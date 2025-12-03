# Dreamport-style CRM API

Lightweight Node.js/Express CRM surface inspired by Dreamport's account workflows. It provides endpoints for managing companies, contacts, deals, pipeline stages, and customer activities while keeping data in-memory for quick experimentation or demos.

## Features
- Dreamport-aligned seed data for teams, companies, contacts, deals, and activities
- RESTful CRUD endpoints for contacts, companies, deals, and activities
- Pipeline stage listing and probability-aware summary metrics
- Simple filtering for owner, stage, health, and other attributes

## Getting Started
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the API server (defaults to port 4000):
   ```bash
   npm start
   ```
3. Explore the root endpoint for a quick capability overview:
   ```bash
   curl http://localhost:4000/
   ```

## Core Endpoints
- `GET /api/summary` — key metrics like company count, deal count, open deal value, and pending activities
- `GET /api/teams` — Dreamport pods and leads
- `GET/POST/PUT/DELETE /api/companies` — manage companies; `GET /api/companies/:id` returns related contacts and deals
- `GET/POST/PUT/DELETE /api/contacts` — manage contacts with filter support for owner, companyId, and touchpoint
- `GET/POST/PUT/DELETE /api/deals` — manage pipeline deals with probability and expected close dates
- `GET /api/deals/pipeline/stages` — fetch standard pipeline stages
- `GET/POST/PUT/DELETE /api/activities` — track calls, tasks, and touchpoints

## Example: Create a Deal
```bash
curl -X POST http://localhost:4000/api/deals \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Dreamport Data Lake",
    "companyId": "<company-id>",
    "value": 120000,
    "currency": "USD",
    "stage": "proposal",
    "probability": 0.6,
    "owner": "Amara Okafor"
  }'
```

Because the CRM is fully in-memory, restarting the server resets all data—perfect for prototyping workflows or extending toward a persistent store.
