CREATE DATABASE IF NOT EXISTS shopverse CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE shopverse;

CREATE TABLE IF NOT EXISTS users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  phone VARCHAR(10),
  role ENUM('CUSTOMER','ADMIN') NOT NULL DEFAULT 'CUSTOMER',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS addresses (
  address_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  full_name VARCHAR(100) NOT NULL,
  street VARCHAR(255) NOT NULL,
  city VARCHAR(80) NOT NULL,
  state VARCHAR(80) NOT NULL,
  pincode VARCHAR(6) NOT NULL,
  phone VARCHAR(10) NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS categories (
  category_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80) NOT NULL UNIQUE
);
CREATE TABLE IF NOT EXISTS products (
  product_id INT AUTO_INCREMENT PRIMARY KEY,
  category_id INT NOT NULL,
  name VARCHAR(120) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  mrp DECIMAL(10,2) NOT NULL,
  stock_qty INT NOT NULL DEFAULT 0,
  image_url TEXT,
  status ENUM('AVAILABLE','OUT_OF_STOCK','DISCONTINUED') NOT NULL DEFAULT 'AVAILABLE',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(category_id),
  INDEX idx_product_name(name), INDEX idx_product_category(category_id)
);
CREATE TABLE IF NOT EXISTS carts (
  cart_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL UNIQUE,
  status ENUM('ACTIVE','CHECKED_OUT') NOT NULL DEFAULT 'ACTIVE',
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS cart_items (
  cart_item_id INT AUTO_INCREMENT PRIMARY KEY,
  cart_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL,
  UNIQUE KEY uq_cart_product(cart_id, product_id),
  FOREIGN KEY (cart_id) REFERENCES carts(cart_id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(product_id)
);
CREATE TABLE IF NOT EXISTS orders (
  order_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  address_id INT NOT NULL,
  total_amount DECIMAL(10,2) NOT NULL,
  status ENUM('PENDING','CONFIRMED','SHIPPED','DELIVERED','CANCELLED') NOT NULL DEFAULT 'PENDING',
  payment_method ENUM('DEMO','COD','RAZORPAY') NOT NULL DEFAULT 'DEMO',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(user_id),
  FOREIGN KEY (address_id) REFERENCES addresses(address_id)
);
CREATE TABLE IF NOT EXISTS order_items (
  order_item_id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  product_name VARCHAR(120) NOT NULL,
  quantity INT NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(product_id)
);
CREATE TABLE IF NOT EXISTS payments (
  payment_id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  transaction_id VARCHAR(150),
  payment_status ENUM('INITIATED','SUCCESSFUL','FAILED','REFUNDED') NOT NULL DEFAULT 'INITIATED',
  method VARCHAR(30) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES orders(order_id)
);
CREATE TABLE IF NOT EXISTS wishlists (
  user_id INT NOT NULL,
  product_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(user_id, product_id),
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS reviews (
  review_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  product_id INT NOT NULL,
  rating TINYINT NOT NULL,
  comment VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_user_product_review(user_id, product_id),
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS coupons (
  coupon_id INT AUTO_INCREMENT PRIMARY KEY,
  code VARCHAR(30) NOT NULL UNIQUE,
  discount_percent INT NOT NULL,
  min_order DECIMAL(10,2) NOT NULL DEFAULT 0,
  active BOOLEAN NOT NULL DEFAULT TRUE
);

INSERT IGNORE INTO categories(name) VALUES ('Mobiles'),('Electronics'),('Fashion'),('Home & Kitchen'),('Beauty'),('Books');
INSERT INTO products(category_id,name,description,price,mrp,stock_qty,image_url,status)
SELECT c.category_id, p.name,p.description,p.price,p.mrp,p.stock_qty,p.image_url,'AVAILABLE'
FROM categories c JOIN (
 SELECT 'Mobiles' cat,'Nova X5 Smartphone (128 GB)' name,'Smooth everyday performance, bright display and all-day battery.' description,14999 price,18999 mrp,18 stock_qty,'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700' image_url UNION ALL
 SELECT 'Electronics','SoundBeat Wireless Headphones','Comfortable wireless headphones with rich sound.',1999,3499,35,'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700' UNION ALL
 SELECT 'Fashion','Everyday Classic Sneakers','Versatile casual sneakers for everyday use.',1299,2199,24,'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700' UNION ALL
 SELECT 'Home & Kitchen','Minimal Ceramic Coffee Set','Elegant ceramic cups for your daily coffee ritual.',799,1199,40,'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=700' UNION ALL
 SELECT 'Beauty','GlowCare Skincare Kit','A simple skincare starter set for daily care.',999,1499,28,'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700' UNION ALL
 SELECT 'Books','The Art of Focus','A practical book about building better habits.',499,699,50,'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=700' UNION ALL
 SELECT 'Electronics','Smart Watch Active','Track activity and stay connected throughout the day.',2499,3999,16,'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700' UNION ALL
 SELECT 'Fashion','Everyday Canvas Backpack','Lightweight backpack with room for daily essentials.',1099,1699,22,'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700'
) p ON p.cat=c.name
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name=p.name);
INSERT IGNORE INTO coupons(code,discount_percent,min_order,active) VALUES ('WELCOME10',10,999,TRUE),('SHOP200',15,1999,TRUE);
