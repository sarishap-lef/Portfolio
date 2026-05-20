# Lessons Log

Recurring issues and the rules they produced. Each lesson here should be reviewed
for promotion into `CLAUDE.md` as a permanent rule.

## Format

```
## [YYYY-MM-DD] Title
**What happened**: brief description of the issue
**Rule**: the exact rule wording to enforce going forward
**Added to CLAUDE.md**: yes / no
```

---

## [2026-05-20] Node 22 required for Vite 8 and ESLint 9

**What happened**: `npm run dev` and `npm run build` crashed on Node 20.10 with
`TypeError: util.styleText is not a function`. Vite 8 uses rolldown which requires
Node ≥ 20.19. ESLint 9 has the same requirement. The system default was 20.10.

**Fix**: Installed fnm 1.39.0 via winget. Node 22.22.3 at:
`C:\Users\alexl\AppData\Roaming\fnm\node-versions\v22.22.3\installation\`

**Rule**: Always prepend Node 22 to PATH before running any npm script:
```bash
export PATH="/c/Users/alexl/AppData/Roaming/fnm/node-versions/v22.22.3/installation:$PATH"
```

**Added to CLAUDE.md**: yes

---

## [2026-05-20] npm install requires --legacy-peer-deps

**What happened**: `npm install` failed with ERESOLVE because `eslint-plugin-react@7.37.5`
declares peer dep `eslint "^3 || ^4 || ... || ^9.7"` but the project installed ESLint 9.x
(which matches `^9.7`). npm strict peer dep resolution rejected it anyway due to version
range formatting. `--legacy-peer-deps` bypasses the check.

**Rule**: Always use `npm install --legacy-peer-deps` for this project.

**Added to CLAUDE.md**: yes (via Node version note)

---

## [2026-05-20] node_modules must be reinstalled when switching Node versions

**What happened**: Switching from Node 20.10 to Node 22.22.3 left the old `node_modules`
in place. Vite crashed with "Cannot find native binding @rolldown/binding-win32-x64-msvc"
because the rolldown native addon was compiled for Node 20 and incompatible with Node 22.

**Rule**: After any Node version switch, delete `node_modules` and `package-lock.json`
and reinstall: `rm -rf node_modules package-lock.json && npm install --legacy-peer-deps`

**Added to CLAUDE.md**: no (covered in memory)
