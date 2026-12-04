# BARIPLUS

A local real-estate management system for a BSc CSE practicum. It uses plain HTML/CSS/JavaScript, Express, Node's built-in SQLite, JWT cookies, bcryptjs and local image storage. No external database or frontend build is required.


## Download for Windows

[![Download for Windows](https://img.shields.io/badge/Download-Windows%20x64-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/addin-alt/BariPlus-Real-Estate-Management-System/releases/download/v1.0.0/BARIPLUS-Windows-x64.zip)

**Portable Edition | v1.0.0 | 37.6 MB**

1. Download the portable ZIP.
2. Extract all files.
3. Double-click `START_BARIPLUS.bat`.
4. The application opens in your default browser.

No separate Node.js, SQLite, pnpm or Docker installation required.

> Pre-release: Mac staging tests passed. Native Windows testing is pending.

## Run

Install Node 24+ and pnpm, then run:

```sh
pnpm install
pnpm dev
```

Open http://127.0.0.1:5000. If port 5000 is occupied, the server automatically tries http://127.0.0.1:5050. Set `PORT` to choose another port. Use `pnpm start` for normal startup and `pnpm test` for isolated API tests. This machine did not have a direct `pnpm` executable; `npx --yes pnpm@10 install`, `npx --yes pnpm@10 dev` and `npx --yes pnpm@10 test` were used successfully.

## Local demo accounts

| Role | Email | Initial password |
| --- | --- | --- |
| Admin | admin@bariplus.local | Admin@12345 |
| Agent | agent@bariplus.local | Agent@12345 |

These are development-only credentials. Change them before exposing the application publicly.

## Features and structure

- Public listing search with filters/sorting/pagination, property details, company content, enquiries and Agent registration.
- Agent listing management, multiple image uploads with preview/cover/order controls, messages, profile and dashboard.
- Admin account management, all listings and assignment, featured selection, enquiry replies, website content, tasks and dashboard.
- `frontend/`: one-page interface and JavaScript.
- `backend/server.js`: REST API and authorization.
- `backend/database.js`: seven-table SQLite schema and idempotent initial seed.
- `backend/data/`: persistent database, local JWT secret and uploads (ignored by Git).
- `tests/`: isolated API verification.
- `docs/reference/`: preserved original academic sources.
- `docs/PROGRESS.md`: current verified status and next action.

The database uses seven business tables: users, listings, listing_images, messages, enquiries, site_content and tasks. Fixed categories live in Listing. All prices are displayed in BDT.

## Demo properties

The first installation creates exactly five demo listings, each with a distinct local photorealistic AI-generated JPEG: Lakeview Apartment (Dhaka), Garden House (Dhaka), City Office Suite (Chattogram), Gulshan Commercial Atrium (Dhaka), and Savar Greenfield Plot (Savar). A sixth local JPEG supplies the homepage hero. These are illustrative demo images, not verified photographs of the advertised properties; see [image provenance](docs/IMAGE_SOURCES.md). Lakeview Apartment begins as the Deal of the Day. Demo records are added once through a versioned seed; later restarts do not overwrite user edits or recreate deleted images.

## Backup

Stop the server, then copy the complete `backend/data/` directory to a safe location. To restore, stop the server and replace that directory with the backup. Keep the `jwt.secret` file with the database if existing sessions should remain valid.

## Status

The public website and panels use a navy-and-gold visual system, a photo-led homepage, responsive layouts, and five distinct local property images. The isolated API suite passes and the live server returns all five demo properties and their images. Public, Agent, and Admin workflows were exercised in a browser against a separate test database, including desktop, tablet, and mobile viewport checks. See [progress](docs/PROGRESS.md) for exact verification. Original reference requirements are superseded where they conflict with the seven-entity simplification. Revised academic diagrams are intentionally deferred per the latest project instruction.
