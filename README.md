## InvoiceFlow (Full‑Stack College Project)

InvoiceFlow is a simple full‑stack web app to manage **Clients**, **Products**, and **Invoices**, with **PDF invoice export**.

### Features (what you can show in demo)

- **Authentication**: register/login/logout (hashed passwords + signed cookie session)
- **Clients**: add + list + delete
- **Products**: add + list + delete
- **Invoices**: create invoice with multiple items, view invoice, download PDF
- **Dashboard**: quick counts (clients/products/invoices)
- **UI/UX**: responsive layout, consistent cards/forms/buttons, clean navigation

### Tech Stack

- **Frontend**: Next.js (App Router) + React + Tailwind CSS
- **Backend**: Next.js Server Actions + API route for PDF
- **Database**: SQLite file using `sql.js` (WASM) stored in `data/app.sqlite`

### Run locally

1. Install dependencies:

```bash
npm install
```

2. Start dev server:

```bash
npm run dev
```

Open `http://localhost:3000`.

### Environment variables

- **AUTH_SECRET**: session signing secret (min 16 chars)

Example (PowerShell):

```bash
$env:AUTH_SECRET="replace-with-a-long-random-secret"
```

### Project theory (use in your report/viva)

- **60/30/10 guideline (suggested mapping)**:
  - **60% Implementation**: UI pages + server actions + database + PDF export
  - **30% Practical/Demo**: user flow (register → add clients/products → create invoice → download PDF)
  - **10% Theory**:
    - **Authentication**: passwords are stored as hashes (not plaintext); session is signed to prevent tampering
    - **Database design**: normalized tables (users, clients, products, invoices, invoice_items) + foreign keys
    - **Full‑stack architecture**: UI + server logic + persistence in one cohesive app

