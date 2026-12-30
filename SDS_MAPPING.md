# ShopVerse implementation mapped to the supplied SDS

| SDS component | Implementation in this project | Main files / endpoints |
|---|---|---|
| User Management | Customer/admin accounts, validation, bcrypt password hashes and sessions | `server.js`: `/api/register`, `/api/login`, `/api/logout`, `/api/me`; `users` table |
| Product Management | Categories, product listing, search, price sort, stock state and admin maintenance | `/api/products`, `/api/categories`, `/api/admin/products`; `products`, `categories` tables |
| Shopping Cart | Add, update, remove and calculate cart contents on the server | `/api/cart`; `carts`, `cart_items` tables |
| Order Management | Address validation, order and item snapshot creation, stock reservation, status tracking and cancellation | `/api/checkout`, `/api/orders`, `/api/admin/orders`; `orders`, `order_items`, `addresses` tables |
| Payment Management | Demo payment, COD and optional Razorpay test checkout with signature verification | `/api/razorpay/create/:id`, `/api/razorpay/verify`; `payments` table |
| Database Management | Primary keys, foreign keys, unique constraints and transaction around order creation | `sql/schema.sql`; MySQL connection pool in `server.js` |

## Purchase flow

1. Browser requests products from Express.
2. Express reads available product/category records from MySQL and returns JSON.
3. A logged-in customer adds items; Express validates quantity and stock and stores cart rows.
4. Checkout validates delivery details and rechecks stock.
5. Express begins a MySQL transaction, creates the address/order/order-items, reserves stock, clears the cart and commits. On an error, it rolls back.
6. Payment is either simulated for demonstration, COD, or initiated through Razorpay test mode.
7. A Razorpay payment is confirmed only after the backend verifies the HMAC signature.

## Extra modules

- Wishlist: `wishlists` table and `/api/wishlist` routes.
- Reviews: `reviews` table and `/api/reviews/:id` route, with a product details review form.
- Coupons: `coupons` table and `/api/coupons/validate` route.
- Admin dashboard: product/order/customer summary, inventory and order status controls.

## Notes for project viva

- A primary key uniquely identifies a row; a foreign key links related rows.
- Passwords are hashed with bcrypt; plain passwords are never written to the database.
- The browser does not decide the final order amount; the backend calculates it from database prices.
- Stock is checked again during checkout, and the order/stock changes are wrapped in a transaction.
- The application stores payment references/status only; it does not store card numbers or CVV.
- The local demo payment is explicitly simulated. It is not a real payment gateway transaction.
