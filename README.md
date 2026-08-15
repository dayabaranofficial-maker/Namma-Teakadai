# Bakery POS

A simple, mobile-friendly sales and inventory app for a small owner-operated bakery.
No backend, no paid services — everything runs in the browser and is stored on the
device using IndexedDB. Works offline after the first visit and can be installed
as an app (PWA).

---

## What it does

- **Sales** — big product cards, tap to add to cart, tap again to adjust quantity.
- **Cart & Payment** — shows the total, displays your QR code for the customer to
  scan, and only records the sale after you tap **Payment received**.
- **Receipt** — a printable/downloadable receipt after every sale.
- **Inventory** — stock goes down automatically after each sale; the app won't
  let you sell more than you have.
- **Dashboard** — today's revenue, orders, items sold, best seller, low stock.
- **Reports** — daily, weekly, monthly, and full sales history.
- **Settings** — bakery name, currency label, low-stock threshold, QR code.
- **Data management** — export a backup file, import a backup, or erase
  everything and start fresh.

All data stays on **this device, in this browser**. There is no cloud, no
account, and no way to recover data if the browser data is cleared — unless
you've exported a backup. Export regularly.

---

## 1. Create a GitHub repository

1. Go to [github.com](https://github.com) and log in (or create a free account).
2. Click **New repository**.
3. Give it a name, e.g. `bakery-pos`. Leave it public. Click **Create repository**.

## 2. Upload the files

1. On your new repository page, click **Add file → Upload files**.
2. Drag in every file and folder from this project:
   `index.html`, `style.css`, `app.js`, `db.js`, `manifest.json`,
   `service-worker.js`, `README.md`, the `icons/` folder, and the `assets/` folder.
3. Click **Commit changes**.

## 3. Enable GitHub Pages

1. In your repository, go to **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Under **Branch**, choose `main` and folder `/ (root)`. Click **Save**.
4. Wait about a minute, then refresh the page — GitHub will show you a link like
   `https://yourusername.github.io/bakery-pos/`.

## 4. Open the application

Visit the link from step 3 on your phone, tablet, or computer. The first time
you open it, some sample products are already loaded so you can try it out.

## 5. Install it as an app (optional but recommended)

- **On Android (Chrome):** open the site, tap the ⋮ menu, then **Add to Home
  screen** or **Install app**.
- **On iPhone/iPad (Safari):** open the site, tap the Share icon, then **Add to
  Home Screen**.
- **On a computer (Chrome/Edge):** open the site, click the install icon (⊕) in
  the address bar.

Once installed, it opens like a normal app and keeps working without internet.

## 6. Add your products

1. Tap the pencil icon (top right) to open **Products**.
2. Tap **+ Add product**.
3. Enter a name, choose a category, set the price and starting stock, and
   optionally upload a photo.
4. Tap **Save product** — it appears immediately on the Sales screen.
5. You can edit or delete any product (including the sample ones) the same way:
   tap it in the Products list.

## 7. Configure your QR code

1. Go to **Settings**.
2. Under **Owner QR code**, tap **Upload QR image** and choose a photo of your
   bank/wallet payment QR code.
3. Tap **Save settings**. It will now show up whenever a customer needs to pay.

## 8. Making a sale

1. On **Sales**, tap **+ ADD** on each product the customer wants (tap again to
   increase quantity).
2. Go to **Cart**, check the total, tap **Proceed to payment**.
3. Show the customer the QR code on screen so they can scan and pay.
4. Once you've actually received the money, tap **Payment received**.
5. A receipt appears — tap **Download receipt** if the customer wants a copy,
   then **+ New sale** to start the next one.

If you tap **Cancel sale** on the payment screen, nothing is recorded and stock
is not affected.

## 9. Viewing reports

Go to **Reports** and switch between **Daily / Weekly / Monthly / History**.
Tap any row in History to see the full details of that transaction.

## 10. Exporting a backup

1. Go to **Settings → Data management**.
2. Tap **Export all data**. A file like `Bakery_Backup_2026-08-15.json`
   downloads — save it somewhere safe (email it to yourself, save to cloud
   storage, etc.). Do this regularly, especially before switching devices.

## 11. Importing a backup

1. Go to **Settings → Data management**.
2. Tap **Import data**, confirm, then choose a previously exported backup file.
3. Review the summary shown and confirm — your products and sales will be
   restored. This replaces whatever is currently on the device.

## 12. Erasing all data and starting fresh

1. Go to **Settings → Danger zone**.
2. Tap **Erase all data**.
3. Read the warning, type **DELETE** in the box, then tap **Erase everything**.
4. All products, sales, and inventory are permanently removed. Your bakery name,
   currency, QR code, and low-stock setting stay as they were. Use this to start
   a new sales period, or before handing the device to someone else.

**Always export a backup before erasing**, since this cannot be undone.

---

## Technical notes

- Pure HTML, CSS, and vanilla JavaScript — no build step, no frameworks.
- Data lives in **IndexedDB** (`db.js`); simple settings also live there.
- Product photos and the QR code are stored as compressed images directly in
  the database, so they're included automatically in every backup.
- `service-worker.js` caches the app shell so it keeps working without a
  network connection after the first successful load.
- Everything runs client-side — there is no server, API key, or paid plan
  required. Hosting on GitHub Pages is free.

## File structure

```
index.html          — app shell and all screens
style.css            — all styling
app.js               — application logic
db.js                — IndexedDB data layer
manifest.json        — PWA install metadata
service-worker.js    — offline caching
icons/               — app icons
assets/images/       — optional static images (not used for data storage)
README.md            — this file
```
