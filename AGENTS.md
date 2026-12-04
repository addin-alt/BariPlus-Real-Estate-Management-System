# BARIPLUS development rules

Build the real estate system with plain HTML/CSS/JavaScript, Node 24+, Express, built-in `node:sqlite`, JWT cookies, bcryptjs and local images. Use exactly seven business tables: users, listings, listing_images, messages, enquiries, site_content and tasks. No category, refresh-session or audit tables. Categories are fixed. Public users see only active, non-deleted listings. Agents manage only assigned listings; Admin manages all. Enforce permissions on the server, use prepared SQL, foreign keys, input validation and CSRF protection. Keep code readable and dependencies minimal. Preserve academic references. Test with an isolated database, and never reset real records.

The current implementation and actual verification results are recorded in `docs/PROGRESS.md`. The latest user instruction authorizes completing implementation without stopping at milestone boundaries. Do not modify the original academic references or generate revised diagrams until a later request.

The database seed is versioned with `PRAGMA user_version`. Five demo listings and their local photorealistic JPEG images are created only during the seed/migration; subsequent restarts must not restore user-deleted images or overwrite edited records. Image provenance is recorded in `docs/IMAGE_SOURCES.md`.
