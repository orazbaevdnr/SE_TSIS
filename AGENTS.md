# AGENTS.md

## Scope
Personal website of Daniyar Orazbaev, KBTU student (Information Systems, SITE). Static site, 3 languages (`kk`, `ru`, `en`).

## Commands
- Local preview: open `index.html` or `npx serve .`

## Conventions
- Semantic HTML (`header`, `nav`, `main`, `section`, `footer`), mobile-first CSS, no inline styles
- All UI and page text lives in `i18n/*.json`, never hardcoded
- Every page has `<html lang>`, UTF-8 encoding, meaningful `<title>` and `<meta name="description">`, and `alt` text on images

## Acceptance Criteria
- `AC-01`...`AC-06+` from `docs/requirements.md`

## Do Not
- Add private data (phone number, home address, IIN/ID, grades, personal documents)
- Add unused dependencies, placeholder "lorem ipsum" text, or secrets
