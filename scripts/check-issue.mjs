#!/usr/bin/env node
// Editorial policy enforcement — see EDITORIAL_POLICY.md.
// Exits non-zero if the most recent issue violates the policy.
// Wired to `prebuild` and to `.husky/pre-commit`.

import { readFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { dirname, resolve } from "node:path"

const __dirname = dirname(fileURLToPath(import.meta.url))
const SEED_PATH = resolve(__dirname, "..", "src", "lib", "seed.ts")

const LEAD_MIN_WORDS = 700
const SECONDARY_MIN_WORDS = 350
const BRIEF_MIN_WORDS = 110
const LEAD_MIN_FACTS = 3
const HOUSE_SUBJECT_CEILING = 0.12
const COLUMN_TARGETS = { AI: 0.35, MarTech: 0.35, Venture: 0.25, Other: 0.05 }
const COLUMN_TOLERANCE = 0.05

const CATEGORY_TO_COLUMN = {
  LLMs: "AI",
  MarTech: "MarTech",
  Venture: "Venture",
  Startups: "Venture",
  "Data & Analysis": "Other",
  Opinion: "Other",
  Events: "Other",
}

const HOUSE_SIGNALS = [
  "rankcaster.ai",
  "rankcaster ai",
  "RankCaster AI",
  "RankCaster",
]

const DISCLOSURE_PATTERN = /Data:\s*RankCaster AI,\s*publisher of this title/i

const src = readFileSync(SEED_PATH, "utf8")

function countWords(text) {
  return (text.match(/\S+/g) ?? []).length
}

function countFacts(text) {
  const money = text.match(/\$[0-9][0-9.,]*\s*(?:million|billion|trillion|m|bn|b)?/gi) ?? []
  const pct = text.match(/[0-9][0-9.,]*\s*(?:per\s*cent|percent|%)/gi) ?? []
  const bareNum = text.match(/\b\d{2,}(?:[,.]\d+)*\b/g) ?? []
  return money.length + pct.length + bareNum.length
}

function parseArticleBlocks() {
  const re = /const\s+(i\d+_[a-zA-Z0-9_]+)\s*:\s*Article\s*=\s*{([\s\S]*?)\n}/g
  const out = new Map()
  let m
  while ((m = re.exec(src)) !== null) {
    out.set(m[1], m[2])
  }
  return out
}

function parseLatestIssue() {
  const idx = src.lastIndexOf("export const ISSUES")
  const after = src.slice(idx)
  const firstBlock = after.match(/{\s*number:\s*(\d+)[\s\S]*?briefs:\s*\[([\s\S]*?)\]\s*,?\s*}/)
  if (!firstBlock) return null
  const number = Number(firstBlock[1])
  const leadMatch = after.match(/lead:\s*(i\d+_[a-zA-Z0-9_]+)/)
  const secondaryMatch = after.match(/secondary:\s*\[([^\]]+)\]/)
  const briefsRaw = firstBlock[2]
  const idRe = /(i\d+_[a-zA-Z0-9_]+)/g
  const briefs = [...briefsRaw.matchAll(idRe)].map((x) => x[1])
  const secondary = secondaryMatch ? [...secondaryMatch[1].matchAll(idRe)].map((x) => x[1]) : []
  return { number, lead: leadMatch?.[1], secondary, briefs }
}

function field(block, key) {
  const re = new RegExp(`${key}:\\s*"((?:[^"\\\\]|\\\\.)*)"`)
  const m = block.match(re)
  return m ? m[1].replace(/\\"/g, '"') : null
}

function contentBody(block) {
  const m = block.match(/content:\s*`([\s\S]*?)`/)
  return m ? m[1] : ""
}

function isHouseSubject(block) {
  const title = field(block, "title") ?? ""
  const teaser = field(block, "teaser") ?? ""
  const headSignals = HOUSE_SIGNALS.some((s) =>
    title.toLowerCase().includes(s.toLowerCase()) || teaser.toLowerCase().includes(s.toLowerCase()),
  )
  const body = contentBody(block)
  const bodyHits = HOUSE_SIGNALS.reduce(
    (n, s) => n + (body.toLowerCase().split(s.toLowerCase()).length - 1),
    0,
  )
  return headSignals || bodyHits >= 3
}

function allIssuesInQuarter() {
  const re = /{\s*number:\s*(\d+),[\s\S]*?date:\s*"(\d{4}-\d{2}-\d{2})"[\s\S]*?lead:\s*(i\d+_[a-zA-Z0-9_]+)[\s\S]*?secondary:\s*\[([^\]]+)\][\s\S]*?briefs:\s*\[([^\]]+)\]/g
  const issues = []
  let m
  while ((m = re.exec(src)) !== null) {
    const idRe = /(i\d+_[a-zA-Z0-9_]+)/g
    issues.push({
      number: Number(m[1]),
      date: m[2],
      lead: m[3],
      secondary: [...m[4].matchAll(idRe)].map((x) => x[1]),
      briefs: [...m[5].matchAll(idRe)].map((x) => x[1]),
    })
  }
  issues.sort((a, b) => (a.date < b.date ? 1 : -1))
  const cutoff = new Date()
  cutoff.setDate(cutoff.getDate() - 28)
  const cutoffIso = cutoff.toISOString().slice(0, 10)
  const recent = issues.filter((i) => i.date >= cutoffIso)
  return recent.length > 0 ? recent : issues.slice(0, 20)
}

function fail(violations) {
  if (violations.length === 0) {
    console.log("editorial policy: PASS")
    process.exit(0)
  }
  console.error("editorial policy: FAIL")
  for (const v of violations) console.error("  - " + v)
  process.exit(1)
}

function main() {
  const blocks = parseArticleBlocks()
  const latest = parseLatestIssue()
  if (!latest) fail(["could not parse latest issue from seed.ts"])

  const v = []

  const leadBlock = blocks.get(latest.lead)
  if (!leadBlock) v.push(`lead not found: ${latest.lead}`)
  else {
    const body = contentBody(leadBlock)
    const words = countWords(body)
    if (words < LEAD_MIN_WORDS) v.push(`lead too short: ${words} words (< ${LEAD_MIN_WORDS})`)
    const facts = countFacts(body)
    if (facts < LEAD_MIN_FACTS) v.push(`lead carries ${facts} quantitative facts (< ${LEAD_MIN_FACTS})`)
  }

  if (latest.secondary.length !== 2) v.push(`secondary count ${latest.secondary.length} (expected 2)`)
  for (const id of latest.secondary) {
    const b = blocks.get(id)
    if (!b) { v.push(`secondary not found: ${id}`); continue }
    const w = countWords(contentBody(b))
    if (w < SECONDARY_MIN_WORDS) v.push(`secondary ${id} too short: ${w} words`)
  }

  if (latest.briefs.length !== 5) v.push(`briefs count ${latest.briefs.length} (expected 5)`)
  for (const id of latest.briefs) {
    const b = blocks.get(id)
    if (!b) { v.push(`brief not found: ${id}`); continue }
    const w = countWords(contentBody(b))
    if (w < BRIEF_MIN_WORDS) v.push(`brief ${id} too short: ${w} words`)
  }

  const all = [latest.lead, ...latest.secondary, ...latest.briefs].filter(Boolean)
  for (const id of all) {
    const b = blocks.get(id)
    if (!b) continue
    if (!field(b, "author")) v.push(`${id}: missing author`)
    if (!field(b, "category")) v.push(`${id}: missing category`)
    if (isHouseSubject(b) && !DISCLOSURE_PATTERN.test(contentBody(b))) {
      v.push(`${id}: house-interest material lacks disclosure line`)
    }
  }

  const quarter = allIssuesInQuarter()
  const columnCounts = { AI: 0, MarTech: 0, Venture: 0, Other: 0 }
  let totalInWindow = 0
  let houseSubjectInWindow = 0
  for (const issue of quarter) {
    const ids = [issue.lead, ...issue.secondary, ...issue.briefs]
    for (const id of ids) {
      const b = blocks.get(id)
      if (!b) continue
      const cat = field(b, "category")
      const col = CATEGORY_TO_COLUMN[cat] ?? "Other"
      columnCounts[col] += 1
      totalInWindow += 1
      if (isHouseSubject(b)) houseSubjectInWindow += 1
    }
  }

  if (totalInWindow > 0) {
    for (const [col, target] of Object.entries(COLUMN_TARGETS)) {
      const share = columnCounts[col] / totalInWindow
      if (Math.abs(share - target) > COLUMN_TOLERANCE) {
        v.push(
          `column mix off: ${col} = ${(share * 100).toFixed(1)}% (target ${(target * 100).toFixed(0)}%, tolerance ±${COLUMN_TOLERANCE * 100}%)`,
        )
      }
    }
    const houseShare = houseSubjectInWindow / totalInWindow
    if (houseShare > HOUSE_SUBJECT_CEILING) {
      v.push(
        `house-subject share ${(houseShare * 100).toFixed(1)}% exceeds ceiling ${(HOUSE_SUBJECT_CEILING * 100).toFixed(0)}%`,
      )
    }
  }

  fail(v)
}

main()
