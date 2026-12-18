# Jenico Mart: full-stack prototype

The Jenico Mart online store, rebuilt as a working full-stack app: a customer storefront (browse, search, cart, phone sign-in, checkout, reseller sign-up) and a staff admin panel (dashboard, products, bulk CSV import and export, orders, reseller approvals).

It looks and works like the earlier static prototype, but the data now lives in a database behind an API, so it is shared across browsers and devices. A product edited in the admin panel shows on every shopper's screen, an order placed on a phone shows up in the admin panel on a laptop, and a logged-in shopper's cart follows them between devices.

It is still a prototype. All products, prices and orders are dummy data, the SMS one-time code is mocked (always **123456**) and payments are mocked (no money moves).

## Stack

| Part | Choice |
| --- | --- |
| Web app and API | [Next.js](https://nextjs.org) 16 (App Router, route handlers), TypeScript |
| Database | SQLite through [Drizzle ORM](https://orm.drizzle.team), using the SQLite that is built into Node.js (`node:sqlite`), so there is no native driver to download or compile. One file at `data/jenico.db`, created and filled with sample data on first run |
| Sign-in | Phone number and one-time code (mocked) for shoppers, email and password for staff. Both use secure, http-only session cookies stored in the database |
| Payments | Mocked. UPI and card are marked paid with a `MOCKPAY-…` reference, cash on delivery and bank transfer are left awaiting payment |

SQLite keeps local setup to one command. Moving to PostgreSQL later means switching the Drizzle dialect and driver; the API and the screens don't change.

## Run it locally

You need [Git](https://git-scm.com/downloads) and [Node.js](https://nodejs.org) **24 LTS** (recommended; `.nvmrc` says 24). Node 22.16 or newer also works. Older versions are refused by `npm install` with a clear message, because they don't include the built-in SQLite the app uses. Check with `node --version`.

Nothing in the project is compiled during install, so you don't need Visual Studio, Python or any C++ build tools on any operating system.

```bash
git clone https://github.com/masterkava/jenico.git
cd jenico
npm install
npm run dev
```

Open <http://localhost:3000>. The first request creates `data/jenico.db` and loads the sample data: 8 categories, 50 products, 2 demo shoppers, 14 orders and 4 reseller applications. Press `Ctrl+C` to stop.

Node prints `ExperimentalWarning: SQLite is an experimental feature` when the server starts. That's expected and harmless.

For a production-style run: `npm run build` and then `npm start`.

To see it from your phone on the same Wi-Fi, open the "Network" address that `npm run dev` prints.

### Windows notes

- **Keep the project out of OneDrive.** OneDrive syncs and locks files while `npm install` writes thousands of them into `node_modules`, which causes `EPERM: operation not permitted` errors and half-finished installs. Clone into a plain folder instead, for example:
  ```bash
  mkdir -p /c/dev && cd /c/dev        # Git Bash; in PowerShell: mkdir C:\dev; cd C:\dev
  git clone https://github.com/masterkava/jenico.git
  ```
  If you already have a copy inside OneDrive, clone a fresh one into `C:\dev` rather than moving it, then delete the old folder.
- **Install Node 24 LTS** from <https://nodejs.org> (the Windows Installer, `.msi`), or with [nvm-windows](https://github.com/coreybutler/nvm-windows): `nvm install 24` then `nvm use 24`. Close and reopen the terminal afterwards and check `node --version` shows `v24.x`.
- **Check npm too.** An old npm installed globally (for example `npm install -g npm@9`) lives in `%AppData%\npm` and keeps being used after you upgrade Node. If `npm --version` shows 9 or lower with Node 24, update it with `npm install -g npm@latest`, then reopen the terminal. The app installs with old npm as well, but a current npm gives clearer errors.
- **After a failed install**, start clean before trying again:
  ```bash
  rm -rf node_modules       # PowerShell: Remove-Item -Recurse -Force node_modules
  npm install
  ```
- Git Bash, PowerShell and Command Prompt all work. If Windows Firewall asks about Node.js on first run, allowing private networks is enough.

### Settings (optional)

Copy `.env.example` to `.env.local` to change the database file, the mock code, the admin login, or to turn off the Prototype bar's demo shortcuts (`DEMO_MODE=false`).

## Demo logins

| Area | How to sign in |
| --- | --- |
| Customer (phone sign-in) | Any 10-digit Indian mobile number (starting with 6, 7, 8 or 9, e.g. 9876543210), then the code **123456**. A new number creates a new account |
| Demo customer | Priya, 9876543210 (or **View as: Customer** in the Prototype bar) |
| Demo reseller | Ravi of Sai Gift Centre, 9820012345 (or **View as: Reseller**) |
| Admin panel | Email **admin@jenicomart.com**, password **jenico** |

Open the admin panel from the **Admin panel** button in the Prototype bar, or go to <http://localhost:3000/#admin>.

## Handy commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the app with live reload on port 3000 |
| `npm run db:reset` | Wipe the database and load the sample data again (the **Reset** button in the Prototype bar does the same) |
| `npm run db:generate` | After changing `src/server/db/schema.ts`, create the SQL migration in `drizzle/`. It is applied automatically on the next start |
| `npm run typecheck` | Check the TypeScript |

**Reset is shared now:** because everyone uses the same database, **Reset** in the Prototype bar reloads the sample data for every device and logs everyone out. Colour theme and filter choices stay per browser.

## Project layout

```
.
├── src/
│   ├── app/
│   │   ├── page.tsx            # Page shell: header, footer, prototype bar
│   │   ├── layout.tsx, globals.css   # Fonts and the three colour themes (same CSS as before)
│   │   └── api/                # The API (see below)
│   ├── client/storefront.js    # Storefront and admin screens, now loading and saving through the API
│   ├── components/Storefront.tsx  # Starts the screens in the browser
│   └── server/
│       ├── db/schema.ts        # Database tables
│       ├── db/index.ts         # Connection, automatic migrations and first-run seeding
│       ├── store.ts            # Business rules: catalogue, orders, resellers, activity log
│       ├── pricing.ts          # Retail, wholesale and carton prices, delivery charges
│       ├── auth.ts             # Shopper and staff sessions
│       └── seed/               # Sample catalogue and demo data
├── drizzle/                    # SQL migrations
├── scripts/reset-db.ts         # npm run db:reset
├── data/catalogue.csv          # Sample sheet for the admin bulk import
└── archive/                    # The static HTML prototypes (v1, v2 and the last one, v3), kept for reference
```

## API

All responses are JSON. Errors come back as `{ "error": "message" }` with a 4xx status.

| Method and path | Who | What |
| --- | --- | --- |
| `GET /api/catalog` | Anyone | Categories and products |
| `POST /api/auth/otp/request` | Anyone | Send a code to `{ phone }` (mocked) |
| `POST /api/auth/otp/verify` | Anyone | Check `{ phone, code }`, create the account if new, log in |
| `POST /api/auth/logout` | Shopper | Log out |
| `GET /api/me`, `PATCH /api/me` | Shopper | Current shopper, their cart and orders; set `{ name }` |
| `PUT /api/me/cart` | Shopper | Save the cart `{ cart: [{ id, q }] }` |
| `GET /api/orders`, `POST /api/orders` | Shopper | List own orders; place an order `{ lines, addr, deliv, pay }`. Prices, stock and totals are recalculated on the server |
| `POST /api/reseller/apply` | Shopper | Send a reseller application |
| `POST /api/admin/login`, `POST /api/admin/logout` | Staff | Staff sign-in |
| `GET /api/admin/overview` | Staff | Products (including hidden), orders, applications and recent changes |
| `POST /api/admin/products`, `PATCH /api/admin/products/:id` | Staff | Add or edit a product |
| `POST /api/admin/products/bulk` | Staff | Apply a reviewed spreadsheet import in one transaction |
| `POST /api/admin/orders/:id/advance` | Staff | Move an order to packed, shipped or delivered |
| `PATCH /api/admin/applications/:id` | Staff | Approve, decline or revoke a reseller `{ status }` |
| `POST /api/auth/demo`, `POST /api/demo/reset`, `POST /api/reseller/demo-approve`, `POST /api/orders/:id/advance` | Demo mode only | Prototype bar shortcuts |

## What's mocked, and what comes next

- **SMS codes:** no SMS is sent, the code is always 123456. Next: an SMS or WhatsApp OTP provider (for example MSG91 or Twilio).
- **Payments:** no payment gateway. Next: Razorpay checkout and webhooks to confirm payment.
- **Product photos:** drawings stand in for photos. Next: image upload and storage.
- **Database:** SQLite file on one machine. Next: PostgreSQL on a managed host.
- **Screens:** the storefront and admin screens are the prototype's plain JavaScript views, loaded by Next.js. Next: move them into React components page by page, with real URLs instead of `#` links.
