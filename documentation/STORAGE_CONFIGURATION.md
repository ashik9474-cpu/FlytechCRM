# Flytech TravelERP — Storage Configuration

**Date:** 25 December 2026  
**Verified External Drive:** `D:\` — `Seagate Expansion Drive` (USB, Online)  
**Capacity:** 1,397.26 GB total | **1,085.58 GB free** (checked 25 Dec 2026)  
**Note on `C:\` Drive:** `C:\` (`OS`) had only **1.93 GB free**, so keeping all dependencies, caches, temp files, and database storage on `D:\TravelERP` is strictly critical.

---

## 1. Directory Structure (`D:\TravelERP`)

```text
D:\TravelERP\
├── frontend\        # Next.js + React + TypeScript + Tailwind CSS
├── backend\         # Node.js + NestJS REST API
├── database\        # PostgreSQL data directory & migrations (Git-ignored)
├── documentation\   # Phase 1–6 specifications (10 core docs)
├── reference\       # Reference inspection exports/HTML
├── screenshots\     # Reference & QA screenshots
├── assets\          # Brand logos, icons, static media
├── uploads\         # User/KYC/proof uploads (Git-ignored)
├── reports\         # Generated PDF/Excel/CSV reports
├── backups\         # DB & config backups (Git-ignored)
├── logs\            # App & script logs (Git-ignored)
├── tests\           # Unit, integration & E2E tests
├── scripts\         # verify-storage.ps1 & startup scripts
├── tools\           # Project-local tools/binaries
├── cache\           # npm / pnpm / Next.js / Prisma caches (Git-ignored)
├── temp\            # TEMP / TMP directory override (Git-ignored)
├── config\          # Local environment configuration (Git-ignored)
├── .gitignore
└── README.md
```

---

## 2. Project-Scoped Environment Variables (Restored by `scripts/verify-storage.ps1`)

| Variable | Value |
|---|---|
| `TRAVELERP_ROOT` | `D:\TravelERP` |
| `TEMP` / `TMP` | `D:\TravelERP\temp` |
| `npm_config_cache` | `D:\TravelERP\cache\npm` |
| `PNPM_HOME` | `D:\TravelERP\tools\pnpm` |
| `PGDATA` | `D:\TravelERP\database\pgdata` |
| `NEXT_TELEMETRY_DISABLED` | `1` |

Run `D:\TravelERP\scripts\verify-storage.ps1` before installing packages, running migrations, or starting servers. It checks that the `Seagate Expansion Drive` is mounted, never falls back to `C:\`, and exports the isolated cache/temp paths for the current terminal session.
