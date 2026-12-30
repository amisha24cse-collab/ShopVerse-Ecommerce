# ShopVerse — E-Commerce Website (SDS Project)

A working local e-commerce web application built around the supplied Software Design Document. It uses the technologies named in the SDS: HTML, CSS, JavaScript, Node.js, Express and MySQL. Razorpay test-mode integration is available when test keys are configured.

## Implemented modules

- **User management:** customer registration/login/logout, validation, bcrypt password hashing, 30-minute session cookie.
- **Product management:** categories, product catalogue, keyword search, category filtering, price sorting, stock visibility, admin create/edit/discontinue.
- **Shopping cart:** add, remove and change quantity; stock and quantity checks; server-side totals.
- **Order management:** delivery address, order creation, stored order-item price snapshots, stock reservation in a database transaction, order history, cancellation before shipping, admin status updates.
- **Payment management:** safe classroom demo payment, cash on delivery, and optional Razorpay test checkout with server-side signature verification. No card details are stored by this site.
- **Database management:** MySQL tables, primary/foreign keys, unique constraints and transactional order creation.
- **Extra features:** wishlist, ratings/reviews API, coupons, low-stock visibility, admin sales/order summary.

## Requirements

1. Windows 10/11 laptop.
2. Node.js LTS (Node 20 or newer recommended) and npm.
3. MySQL Server 8.x. MySQL Workbench is helpful but optional.
4. Internet connection for the remote product photos and Google Fonts. The app and database run locally.

## Step-by-step setup on Windows

### Step 1 — Install/check Node.js

Install Node.js LTS from https://nodejs.org/ and keep the option to add Node to PATH enabled. Close and reopen PowerShell, then run:

```powershell
node --version
npm --version
```

### Step 2 — Install MySQL

Install MySQL Community Server (and optionally MySQL Workbench) from https://dev.mysql.com/downloads/installer/. Remember the root password you create during installation. Make sure the MySQL service is running.

### Step 3 — Extract the project

Extract `ShopVerse_Ecommerce_SDS.zip` to a simple location, for example:

```text
C:\Users\YOUR_NAME\Documents\shopverse-ecommerce
```

Open that folder in File Explorer. Use **Open in Terminal** or open PowerShell and change directory to the extracted folder:

```powershell
cd "$HOME\Documents\shopverse-ecommerce"
```

### Step 4 — Create the database and tables

**Option A: MySQL Workbench**

1. Open MySQL Workbench and connect to your local MySQL server.
2. Choose **File → Open SQL Script**.
3. Select `sql\schema.sql` inside the extracted project folder.
4. Click the lightning-bolt Execute button.
5. Refresh the Schemas panel. You should see the `shopverse` database and its tables.

**Option B: MySQL command line**

Open PowerShell in the project folder and run (enter your MySQL root password when prompted):

```powershell
mysql -u root -p
```

Then at the `mysql>` prompt:

```sql
SOURCE C:/Users/YOUR_NAME/Documents/shopverse-ecommerce/sql/schema.sql;
```

Use your actual Windows username/path. Then type `exit;`.

### Step 5 — Configure the database connection

In PowerShell, inside the project folder:

```powershell
Copy-Item .env.example .env
notepad .env
```

Set `DB_PASSWORD` to the MySQL root password you created. Keep `DB_HOST=localhost`, `DB_USER=root`, `DB_NAME=shopverse` if you used the default setup. Change `SESSION_SECRET` to a long random string. Save and close Notepad.

### Step 6 — Install project packages

```powershell
npm install
```

Wait until it finishes. This installs Express, MySQL driver, bcrypt and the optional Razorpay SDK.

### Step 7 — Create the administrator account

```powershell
npm run seed
```

Demo administrator login:

```text
Email:    admin@shopverse.local
Password: Admin@123
```

Change this password before using the application beyond a classroom demonstration. The seed script stores a bcrypt password hash, not the plain password.

### Step 8 — Start the website

```powershell
npm start
```

You should see:

```text
ShopVerse running at http://localhost:3000
```

Open Chrome or Edge and visit **http://localhost:3000**.

Keep the PowerShell window open while using the website. To stop the server, press `Ctrl + C` in that window.

## How to demonstrate the project

### Customer flow

1. Open the home page and browse the seeded products.
2. Search for a product or select a category; use the sort dropdown.
3. Click **Login → Create account** and register with a valid name, email, password (at least 8 characters with a letter and number) and 10-digit phone number.
4. Add products to cart. Try changing quantity or removing an item.
5. Go to Cart → Continue to checkout. Enter a delivery address and 6-digit PIN.
6. Try coupon `WELCOME10` on an order of ₹999 or more, or `SHOP200` on an order of ₹1,999 or more.
7. Select **Demo online payment**. The website creates a pending order; click **Simulate successful payment** to confirm it. This is simulated and does not charge money.
8. Alternatively choose **Cash on delivery** to create a confirmed COD order.
9. Open **My orders** from your account menu to view order history and cancel an eligible order.
10. Save products with the heart icon to use the wishlist.

### Admin flow

1. Log in with the admin credentials above.
2. Click **Admin** in the top navigation.
3. View product, order, sales and customer summary cards.
4. Add a product with its category, price, MRP, stock and image URL.
5. Edit stock/name/price or discontinue a product from Inventory Management.
6. Change an order to Confirmed, Shipped or Delivered from Order Management.

## Optional Razorpay test integration

Razorpay is optional because it requires a Razorpay account and API keys. Never paste live keys into this student demo.

1. Create or access a Razorpay account and obtain **test-mode** Key ID and Key Secret.
2. Put them in `.env`:

```text
RAZORPAY_KEY_ID=your_test_key_id
RAZORPAY_KEY_SECRET=your_test_key_secret
```

3. Stop and restart `npm start`.
4. During checkout, select **Razorpay (test mode)**. The backend creates the gateway order and verifies the returned signature before confirming the order.

Without test keys, use Demo online payment or Cash on delivery. The app never stores card numbers or CVV.

## Common problems

- **`node` is not recognized:** reinstall Node.js with PATH enabled, then close and reopen PowerShell.
- **`npm` is not recognized:** same fix as above; verify `npm --version`.
- **`ECONNREFUSED` / cannot connect to MySQL:** start the MySQL Windows service and check `.env` host/password.
- **`Access denied for user root`:** correct `DB_PASSWORD` in `.env`.
- **`Unknown database 'shopverse'`:** run `sql\schema.sql` in MySQL Workbench.
- **`Table doesn't exist`:** ensure the full schema script executed successfully against the `shopverse` database.
- **Port 3000 is already in use:** change `PORT=3001` in `.env`, restart, and open `http://localhost:3001`.
- **Product photos do not load:** check internet connection; product image URLs are remote Unsplash images.

## Important scope/security notes

- This is a local academic project, not a production Flipkart clone. It does not include courier-partner tracking, warehouse management or a native mobile app, consistent with the SDS scope.
- Express's default in-memory session store is suitable only for local demonstration; production deployment needs a persistent session store, HTTPS, CSRF protection, rate limiting, secure secrets and hardened cookie settings.
- Razorpay live payments, actual refunds and delivery-partner tracking are not enabled by default. The demo payment button is explicitly simulated.
- Product reviews have a backend API, review data model and a review form on the product details panel.
