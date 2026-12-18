# Jenico Mart storefront prototype

A clickable prototype of the Jenico Mart online store: a customer storefront (browse, search, cart, phone sign-in, checkout, reseller sign-up) and an admin panel (orders, products, bulk CSV import and export, reseller applications).

It is plain HTML, CSS and JavaScript with no build step and no backend. All data is dummy data, and everything you do (cart, orders, admin edits) is saved in your browser's `localStorage`.

## Project layout

```
.
├── index.html            # The current prototype (storefront + admin panel)
├── data.js               # Sample categories and products used by the pages
├── data/
│   └── catalogue.csv     # The same catalogue as a CSV, for the admin bulk import
└── archive/
    ├── index.v1.html     # Earlier version 1, kept for reference
    └── index.v2.html     # Earlier version 2, kept for reference
```

## Run it locally

### 1. Get the code

You need [Git](https://git-scm.com/downloads) installed.

```bash
git clone https://github.com/masterkava/jenico.git
cd jenico
```

Or, without Git, download the ZIP from the green **Code** button on GitHub and unzip it.

### 2. Open it

**Quickest:** double-click `index.html` to open it in your browser. That's all most people need.

**Recommended:** serve the folder with a small local web server, which behaves more like a real website. Run one of these from inside the `jenico` folder:

| You have | Command |
| --- | --- |
| Python 3 | `python3 -m http.server 8000` (on Windows: `py -m http.server 8000`) |
| Node.js | `npx serve .` (or `npx http-server -p 8000`) |
| VS Code | Install the **Live Server** extension, right-click `index.html`, choose **Open with Live Server** |

Then open <http://localhost:8000> (or the address the command prints). Press `Ctrl+C` in the terminal to stop the server.

An internet connection is only needed for the Google Fonts; without it, the pages fall back to system fonts.

## Demo logins

These are prototype logins only, shown on the sign-in screens too.

| Area | How to sign in |
| --- | --- |
| Customer (phone sign-in) | Enter any 10-digit Indian mobile number (starting with 6, 7, 8 or 9, e.g. 9876543210), then the code **123456** |
| Admin panel | Email **admin@jenicomart.com**, password **jenico** |

To open the admin panel, use the **Admin panel** button in the "Prototype" bar, or go to `index.html#admin`. The same bar lets you view the store as a guest, customer or reseller.

## Handy tips

- **Reset the demo:** your cart, orders and admin edits are kept in `localStorage` under the key `jm-proto`. To start fresh, open the browser dev tools console and run `localStorage.removeItem("jm-proto")`, then reload. A private/incognito window also starts clean.
- **Try the bulk import:** open **Bulk update** in the admin panel and upload `data/catalogue.csv` (or an edited copy) to see the change preview.
- **Change the sample catalogue:** edit `data.js`. Each product row lists id, name, category, drawing, MRP, retail price, wholesale price, reseller minimum quantity, stock, tags, description and features.
- **Older versions:** open `archive/index.v1.html` or `archive/index.v2.html` the same way. They share the same `data.js`.
