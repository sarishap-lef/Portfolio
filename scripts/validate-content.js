#!/usr/bin/env node
/**
 * Validates case study content files against the schema rules.
 * Text-based analysis — does not import modules (avoids image import issues).
 *
 * Rules sourced from docs/case-study-schema.md and docs/voice.md
 */

import { readdir, readFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'

const PROJECTS_DIR = resolve('src/content/projects')

const REQUIRED_META_KEYS = [
  'slug', 'title', 'subtitle', 'description',
  'company', 'role', 'chips', 'timeline', 'image',
]

const VALID_BLOCK_TYPES = [
  'paragraphs', 'callout', 'student-types',
  'personas', 'concept', 'bordered-card',
]

const VOICE_FILLER = [
  'improve the user experience',
  'user-centric',
  'seamless',
  'intuitive journey',
  'leverage synergies',
  'holistic approach',
  'the goal was to',
]

let totalErrors = 0
let totalWarnings = 0

function report(slug, level, msg) {
  const icon = level === 'error' ? '✗' : '⚠'
  console.log(`  ${icon} ${msg}`)
  if (level === 'error') totalErrors++
  else totalWarnings++
}

function validate(slug, source) {
  // Required meta keys — match both `key: value` and ES6 shorthand `key,`
  for (const key of REQUIRED_META_KEYS) {
    const pattern = new RegExp(`\\b${key}\\s*[,:]`)
    if (!pattern.test(source)) {
      report(slug, 'error', `meta.${key} appears to be missing`)
    }
  }

  // slug must match filename
  const slugMatch = source.match(/slug\s*:\s*['"]([^'"]+)['"]/)
  if (slugMatch && slugMatch[1] !== slug) {
    report(slug, 'error', `meta.slug "${slugMatch[1]}" doesn't match filename "${slug}"`)
  }

  // Empty sections
  if (/sections\s*:\s*\[\s*\]/.test(source)) {
    report(slug, 'warn', 'sections is empty — page shows "Case study coming soon"')
    return
  }

  // Unknown block types
  for (const [, type] of source.matchAll(/type\s*:\s*['"]([^'"]+)['"]/g)) {
    if (!VALID_BLOCK_TYPES.includes(type)) {
      report(slug, 'error', `unknown block type: "${type}" — see docs/case-study-schema.md`)
    }
  }

  // Unresolved placeholders
  if (source.includes('[NEEDS:')) {
    const count = (source.match(/\[NEEDS:/g) || []).length
    report(slug, 'warn', `${count} unresolved [NEEDS: ...] placeholder(s) — must resolve before deploy`)
  }

  // Voice filler phrases
  const lower = source.toLowerCase()
  for (const phrase of VOICE_FILLER) {
    if (lower.includes(phrase)) {
      report(slug, 'warn', `banned phrase: "${phrase}" — see docs/voice.md`)
    }
  }
}

async function main() {
  console.log('Validating content files...\n')

  let files
  try {
    files = (await readdir(PROJECTS_DIR)).filter((f) => f.endsWith('.js'))
  } catch {
    console.error(`Cannot read ${PROJECTS_DIR}`)
    process.exit(1)
  }

  for (const file of files) {
    const slug = file.replace('.js', '')
    const source = await readFile(join(PROJECTS_DIR, file), 'utf8')
    console.log(`  ${slug}`)
    validate(slug, source)
  }

  console.log(`\n${files.length} file(s) checked — ${totalErrors} error(s), ${totalWarnings} warning(s).\n`)

  if (totalErrors > 0) {
    console.error('Validation failed. Fix errors before deploying.')
    process.exit(1)
  }

  if (totalWarnings > 0) {
    console.warn('Validation passed with warnings.')
  } else {
    console.log('All content valid ✓')
  }
}

main()
