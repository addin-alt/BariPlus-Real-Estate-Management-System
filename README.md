<div align="center">
  <img src="frontend/assets/hero-architecture.jpg" alt="Contemporary architecture — BARIPLUS illustrative demo imagery" width="100%" />
  <h1>BARIPLUS</h1>
  <h3>Real Estate Management System</h3>
  <p><em>Space to live. Room to grow.</em></p>
  <p>A full-stack property discovery and management platform built for a BSc CSE academic practicum.</p>
  <a href="https://github.com/addin-alt/BariPlus-Real-Estate-Management-System/releases/download/v1.0.0/BARIPLUS-Windows-x64.zip"><img src="https://img.shields.io/badge/DOWNLOAD_FOR_WINDOWS-x64_PORTABLE-1266B4?style=for-the-badge&logo=windows&logoColor=white" alt="Download for Windows x64" /></a>
  <a href="https://github.com/addin-alt/BariPlus-Real-Estate-Management-System/releases/tag/v1.0.0"><img src="https://img.shields.io/badge/RELEASE-v1.0.0-F0C477?style=for-the-badge&logo=github&logoColor=black" alt="Release v1.0.0" /></a>
  <p><sub>37.6 MB &nbsp;·&nbsp; One-click launcher &nbsp;·&nbsp; Offline runtime &nbsp;·&nbsp; Pre-release</sub></p>
  <p>
    <img src="https://img.shields.io/badge/Node.js-24%2B-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js 24+" />
    <img src="https://img.shields.io/badge/Express.js-5-222222?style=flat-square&logo=express&logoColor=white" alt="Express.js 5" />
    <img src="https://img.shields.io/badge/SQLite-Embedded-003B57?style=flat-square&logo=sqlite&logoColor=white" alt="Embedded SQLite" />
    <img src="https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="Vanilla JavaScript" />
    <img src="https://img.shields.io/badge/pnpm-Package_Manager-F69220?style=flat-square&logo=pnpm&logoColor=white" alt="pnpm" />
  </p>
  <p><a href="#quick-start">Quick Start</a> &nbsp;·&nbsp; <a href="#features">Features</a> &nbsp;·&nbsp; <a href="#architecture">Architecture</a> &nbsp;·&nbsp; <a href="#documentation">Documentation</a></p>
</div>

---

## Overview

BARIPLUS brings property discovery, listing administration and real estate operations together in a single, responsive web application. Visitors can explore available properties, agents can manage their assigned listings, and administrators can manage the platform's users, content and daily operations.

The application runs locally with an embedded database and a single Node.js server. It requires neither an external database service nor a frontend build pipeline.

<div align="center">
  <table>
    <tr>
      <td align="center" width="25%"><strong>3</strong><br/><sub>User roles</sub></td>
      <td align="center" width="25%"><strong>7</strong><br/><sub>Business entities</sub></td>
      <td align="center" width="25%"><strong>5</strong><br/><sub>Demo properties</sub></td>
      <td align="center" width="25%"><strong>1</strong><br/><sub>Embedded database</sub></td>
    </tr>
  </table>
</div>

## Quick Start

### Option A — Windows Portable Edition

**Recommended for academic presentations and local demonstrations.**

[![Download portable ZIP](https://img.shields.io/badge/Download-BARIPLUS_Windows_x64-1266B4?style=for-the-badge)](https://github.com/addin-alt/BariPlus-Real-Estate-Management-System/releases/download/v1.0.0/BARIPLUS-Windows-x64.zip)

1. Download [`BARIPLUS-Windows-x64.zip`](https://github.com/addin-alt/BariPlus-Real-Estate-Management-System/releases/download/v1.0.0/BARIPLUS-Windows-x64.zip) from the release assets.
2. Extract the **entire ZIP** to a writable folder on your Windows PC.
3. Double-click **`START_BARIPLUS.bat`**.
4. Keep the launcher window open. Your default browser should open automatically; otherwise, open the URL printed in the window.

The bundled runtime starts the backend, initializes SQLite and serves the frontend. Subsequent launches preserve database records and uploaded images. Press `Ctrl+C` in the launcher to stop the server.

| Requirement | Portable edition |
| :--- | :--- |
| Operating system | Supported Windows x64 (Intel/AMD) |
| Node.js / npm / pnpm installation | Not required |
| External database / Docker | Not required |
| Internet after download | Not required for application runtime |
| Local permissions | Execute the bundled runtime and write to the extracted folder |

> [!NOTE]
> **Pre-release:** macOS staging smoke tests and ZIP integrity checks passed. Native Windows launcher testing is pending. Download the named portable asset, not GitHub's automatic source code ZIP.

### Option B — Run from Source

For developers on a supported Windows, macOS or Linux system, install Node.js **24+** and pnpm.

```bash
git clone https://github.com/addin-alt/BariPlus-Real-Estate-Management-System.git
cd BariPlus-Real-Estate-Management-System
pnpm install
pnpm dev
```

Open **http://127.0.0.1:5000/**. If the default port is occupied, the application tries `5050`. You can also configure `PORT` explicitly.

<details>
<summary><strong>Alternative commands and development utilities</strong></summary>

If pnpm is not installed globally, npm can invoke it:

```bash
npx --yes pnpm@10 install
npx --yes pnpm@10 dev
```

| Command | Purpose |
| :--- | :--- |
| `pnpm dev` | Start development server with watch mode |
| `pnpm start` | Start server without watch mode |
| `pnpm test` | Run isolated API regression tests |

</details>

## Demo Accounts

The first launch of a fresh database initializes two local demo accounts.

| Role | Email | Initial password |
| :--- | :--- | :--- |
| **Admin** | `admin@bariplus.local` | `Admin@12345` |
| **Agent** | `agent@bariplus.local` | `Agent@12345` |

> Demo credentials are intended for local academic use only. Change the initial passwords before any broader deployment.

## Features

| Visitor | Agent | Admin |
| :--- | :--- | :--- |
| Browse active listings | Personal dashboard | Administrative dashboard |
| Search, filter and sort properties | Create and edit assigned listings | Manage user accounts and roles |
| View property details and image galleries | Publish, hide and delete assigned listings | Manage all listings and agent assignments |
| Explore Deal of the Day | Upload, reorder and select cover images | Select Deal of the Day |
| Read About Us and Services | Send, read and reply to internal messages | Manage internal messages and visitor enquiries |
| Submit contact enquiries | Update profile and password | Manage website content and tasks |
| Register as an Agent | Sign in and sign out | Update profile and password |

Enquiry replies are recorded in the Admin panel; the application does not send automated email replies. Property categories are fixed rather than managed through a separate category module.

## Property Showcase

<table>
  <tr>
    <td width="33%" align="center"><img src="frontend/assets/demo-apartment.jpg" alt="Lakeview Apartment" width="100%"/><br/><strong>Lakeview Apartment</strong><br/><sub>Dhaka · Sale · Featured on first launch</sub></td>
    <td width="33%" align="center"><img src="frontend/assets/demo-house.jpg" alt="Garden House" width="100%"/><br/><strong>Garden House</strong><br/><sub>Dhaka · Sale</sub></td>
    <td width="33%" align="center"><img src="frontend/assets/demo-office.jpg" alt="City Office Suite" width="100%"/><br/><strong>City Office Suite</strong><br/><sub>Chattogram · Rent</sub></td>
  </tr>
  <tr>
    <td width="33%" align="center"><img src="frontend/assets/demo-commercial.jpg" alt="Gulshan Commercial Atrium" width="100%"/><br/><strong>Gulshan Commercial Atrium</strong><br/><sub>Dhaka · Rent</sub></td>
    <td width="33%" align="center"><img src="frontend/assets/demo-land.jpg" alt="Savar Greenfield Plot" width="100%"/><br/><strong>Savar Greenfield Plot</strong><br/><sub>Savar · Sale</sub></td>
    <td width="33%" align="center"><strong>Local image storage</strong><br/><sub>No external image URLs required at runtime</sub></td>
  </tr>
</table>

*Images are photorealistic AI-generated illustrations for demonstration, not verified photographs of advertised properties. See [image provenance](docs/IMAGE_SOURCES.md). All property prices are displayed in BDT.*

## Architecture

BARIPLUS follows a lightweight client–server architecture, with a REST API and one persistent SQLite database. Express serves both the frontend and API from the same local application.

```mermaid
flowchart LR
    V[Visitor / Agent / Admin] --> UI[HTML · CSS · JavaScript]
    UI <-->|HTTP / JSON| API[Node.js · Express REST API]
    API <--> AUTH[JWT · bcryptjs · Role checks]
    API <--> DB[(SQLite)]
    API <--> FILES[Local image storage]
```

### Technology Stack

| Layer | Implementation |
| :--- | :--- |
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Node.js 24+, Express.js 5 |
| Database | Embedded SQLite via `node:sqlite` |
| Authentication | JWT HTTP-only cookies, bcryptjs password hashing |
| Image handling | Multer, local filesystem storage |
| Testing | Node.js built-in test runner, isolated API regression and browser QA |
| Distribution | pnpm, bundled Windows x64 Node.js runtime |

### Data Model

| Entity | Responsibility |
| :--- | :--- |
| `User` | Accounts, roles and status |
| `Listing` | Property data, assignment, visibility and featured selection |
| `ListingImage` | Property images, cover and display order |
| `Message` | Internal communication and replies |
| `Enquiry` | Visitor enquiries and recorded responses |
| `SiteContent` | Dynamic public website content |
| `Task` | Administrative tasks and completion status |

All seven business tables reside in a single SQLite database. Listings support soft deletion, and demo data is initialized through a versioned seed that preserves subsequent user edits.

## Project Structure

```text
BariPlus/
├── frontend/
│   ├── index.html             # Responsive interface and styles
│   ├── app.js                 # Client-side logic and API integration
│   └── assets/                # Local property and hero images
├── backend/
│   ├── server.js              # Express routes and authorization
│   ├── database.js            # SQLite schema and versioned demo seed
│   └── data/                  # Runtime database, secret and uploads (ignored)
├── docs/
│   ├── reference/             # Original academic references
│   ├── DEVELOPMENT_PLAN.md
│   ├── IMAGE_SOURCES.md
│   └── PROGRESS.md
├── tests/
│   └── api.test.js            # Isolated regression suite
├── package.json
├── pnpm-lock.yaml
└── README.md
```

## Documentation

| Resource | Description |
| :--- | :--- |
| [Entity Relationship Diagram](BARIPLUS_Final_ERD.png) · [Editable Draw.io](BARIPLUS_Final_ERD.drawio) | Simplified Chen ERD |
| [Use Case Diagram](BARIPLUS_Final_Use_Case.png) · [Editable Draw.io](BARIPLUS_Final_Use_Case.drawio) | UML system interactions |
| [Requirement Analysis v2](BariPlus_Requirement_Analysis_v2.docx) | Academic requirement reference |
| [Development Plan](docs/DEVELOPMENT_PLAN.md) | Project development approach |
| [Implementation & QA Record](docs/PROGRESS.md) | Completed work and recorded tests |
| [Image Sources](docs/IMAGE_SOURCES.md) | Demo image provenance |

<details>
<summary><strong>View academic diagrams</strong></summary>

### Entity Relationship Diagram

<img src="BARIPLUS_Final_ERD.png" alt="BARIPLUS Chen ERD" width="100%" />

### Use Case Diagram

<img src="BARIPLUS_Final_Use_Case.png" alt="BARIPLUS UML use case diagram" width="100%" />

</details>

Original academic references are preserved in `docs/reference/`. Where older requirements conflict with the simplified system, the implemented source code defines the current application behavior.

## Quality & Security

- Server-side role and listing ownership checks
- Parameterized SQL queries, foreign keys and validated input
- bcryptjs password hashing and JWT session invalidation
- HTTP-only cookies and request-origin/header checks
- Image type and upload size validation
- Persistent database and local image storage

| Verification | Recorded result |
| :--- | :--- |
| Isolated API regression | 1 scenario passed, 0 failures |
| Browser workflows | Public, Agent and Admin flows exercised |
| Responsive viewport checks | 1440 px, 768 px and 390 px on tested screens |
| Database persistence | Restart behavior tested |
| Portable staging smoke test | Homepage, five listings, five covers and hero passed |
| ZIP integrity / runtime checksum | Passed during packaging |
| Native Windows launcher | Pending |

See the [QA record](docs/PROGRESS.md) for test coverage and limitations. These are recorded development results, not live CI indicators.

## Backup & Local Storage

Stop the server before copying the complete `backend/data/` directory to a secure backup location. To restore, stop the server and replace that directory with your backup. Keep the JWT secret private; retain it alongside the database only if existing sessions should remain valid. Do not commit runtime data or secrets to Git.

---

<div align="center">
  <strong>BARIPLUS</strong><br/>
  <sub>Designed for a BSc CSE academic practicum · Built with a lightweight full-stack architecture</sub>
  <br/><br/>
  <a href="https://github.com/addin-alt/BariPlus-Real-Estate-Management-System/releases/tag/v1.0.0">Release v1.0.0</a> &nbsp;·&nbsp; <a href="#quick-start">Get Started</a> &nbsp;·&nbsp; <a href="#documentation">Project Documentation</a>
</div>
