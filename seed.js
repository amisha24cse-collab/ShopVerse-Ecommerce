require('dotenv').config();
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');

const imagePool = ['photo-1511707171634-5f897ff02aa9','photo-1505740420928-5e560c06d30e','photo-1542291026-7eec264c27ff','photo-1514228742587-6b1558fcca3d','photo-1608248543803-ba4f8c70ae0b','photo-1544947950-fa07a98d237f','photo-1523275335684-37898b6baf30','photo-1553062407-98eeb64c6a62','photo-1521572163474-6864f9cf17ab','photo-1542272604-787c3835535d','photo-1596755094514-f87e34085b2c','photo-1511499767150-a48a237f0083','photo-1602143407151-7111542de6e8','photo-1587829741301-dc798b83add3','photo-1522335789203-aabd1fc54bc9','photo-1594035910387-fea47794261f','photo-1597872200969-2b65d56bd16b','photo-1507473885765-e6ed057f782c','photo-1544816155-12df9643f363','photo-1524592094714-0f0654e20314'];

const catalog = {
  'Mobiles': [
    ['Nova X5 Smartphone 128GB','Fast everyday smartphone with a bright display and long battery life.',14999,18999,'photo-1523275335684-37898b6baf301511707171634-5f897ff02aa9'],
    ['Nova X5 Pro 256GB','Premium smartphone with a sharp camera and smooth performance.',22999,27999,'photo-1523275335684-37898b6baf301592899677977-9c10ca588bbd'],
    ['PixelWave 5G Phone','5G-ready phone for streaming, photos and daily tasks.',17999,21999,'photo-1523275335684-37898b6baf301511707171634-5f897ff02aa9'],
    ['Aero Mini Smartphone','Compact phone with a crisp screen and reliable battery.',9999,12999,'photo-1523275335684-37898b6baf301598327105666-5b89351aff97'],
    ['Luma Max Android Phone','Large-screen Android phone with plenty of storage.',13499,16999,'photo-1523275335684-37898b6baf301598327105666-5b89351aff97'],
    ['Zenith Camera Phone','Capture everyday moments with a versatile camera system.',19999,24999,'photo-1523275335684-37898b6baf301511707171634-5f897ff02aa9'],
    ['Orbit 5G 128GB','Smooth 5G performance for work, games and entertainment.',15999,19999,'photo-1523275335684-37898b6baf301592899677977-9c10ca588bbd'],
    ['Spark Lite Smartphone','Budget-friendly phone for calls, apps and browsing.',7499,9999,'photo-1523275335684-37898b6baf301598327105666-5b89351aff97'],
    ['Titan Pro Smartphone','Powerful phone with a vivid display and fast charging.',26999,31999,'photo-1523275335684-37898b6baf301511707171634-5f897ff02aa9'],
    ['Vivid AMOLED Phone','Enjoy rich colours and detailed visuals on an AMOLED screen.',18999,22999,'photo-1523275335684-37898b6baf301592899677977-9c10ca588bbd'],
    ['Wave Plus 5G','A balanced smartphone with dependable all-day performance.',14499,17999,'photo-1523275335684-37898b6baf301511707171634-5f897ff02aa9'],
    ['Edge Fold Case Bundle Phone','Stylish smartphone bundle with a protective case.',16499,20499,'photo-1523275335684-37898b6baf301598327105666-5b89351aff97'],
    ['Click 50MP Camera Phone','Take detailed photos with a high-resolution camera.',11999,14999,'photo-1523275335684-37898b6baf301511707171634-5f897ff02aa9'],
    ['PowerMax 6000mAh Phone','Long-lasting battery phone for busy days.',13999,17499,'photo-1523275335684-37898b6baf301592899677977-9c10ca588bbd'],
    ['Glide 5G Smartphone','Slim design, fast connectivity and smooth scrolling.',17499,21499,'photo-1523275335684-37898b6baf301511707171634-5f897ff02aa9'],
    ['Core A2 Smartphone','Simple and dependable smartphone for everyday use.',8499,10999,'photo-1523275335684-37898b6baf301598327105666-5b89351aff97'],
    ['Vision Ultra 256GB','Extra storage and a brilliant display for entertainment.',24999,29999,'photo-1523275335684-37898b6baf301592899677977-9c10ca588bbd'],
    ['FlashCharge 5G Phone','Fast charging and responsive performance in one phone.',15499,19499,'photo-1523275335684-37898b6baf301511707171634-5f897ff02aa9'],
    ['Studio Selfie Smartphone','Front camera phone designed for video calls and selfies.',12999,15999,'photo-1523275335684-37898b6baf301598327105666-5b89351aff97'],
    ['Essential 4G Smartphone','Affordable smartphone for essential apps and communication.',6999,8999,'photo-1523275335684-37898b6baf301592899677977-9c10ca588bbd']
  ],
  'Electronics': [
    ['SoundBeat Wireless Headphones','Comfortable wireless headphones with rich sound.',1999,3499,'photo-1523275335684-37898b6baf301505740420928-5e560c06d30e'],
    ['Smart Watch Active','Track activity and stay connected throughout the day.',2499,3999,'photo-1523275335684-37898b6baf301523275335684-37898b6baf30'],
    ['Bluetooth Mini Speaker','Portable speaker with clear sound for music anywhere.',1499,2299,'photo-1523275335684-37898b6baf301608043152269-423dbba4e7e1'],
    ['Pro Wireless Mouse','Ergonomic wireless mouse for work and study.',799,1299,'photo-1523275335684-37898b6baf301527814050087-3793815479db'],
    ['Mechanical Gaming Keyboard','Responsive keys and a comfortable layout for gaming.',2299,3299,'photo-1523275335684-37898b6baf301587829741301-dc798b83add3'],
    ['HD Webcam 1080p','Clear video for online classes and meetings.',1699,2499,'photo-1523275335684-37898b6baf301523275335684-37898b6baf30'],
    ['USB-C Fast Charger 30W','Compact fast charger for compatible devices.',999,1499,'photo-1523275335684-37898b6baf301583863788434-e58a36330cf0'],
    ['Power Bank 20000mAh','Extra portable power for travel and busy days.',1799,2499,'photo-1523275335684-37898b6baf301609592424833-7b6f4d8f5f6b'],
    ['Noise Cancel Earbuds','True wireless earbuds with a snug fit.',1899,2999,'photo-1523275335684-37898b6baf301606220945770-b5b6c2c55bf1'],
    ['Laptop Stand Aluminium','Raise your laptop for a more comfortable desk setup.',1199,1799,'photo-1523275335684-37898b6baf301527864550417-7fd91fc51a46'],
    ['Portable SSD 1TB','Fast portable storage for files and backups.',5999,7999,'photo-1523275335684-37898b6baf301597872200969-2b65d56bd16b'],
    ['27-inch Full HD Monitor','Large clear display for work, study and entertainment.',10999,13999,'photo-1523275335684-37898b6baf301527443224154-c4a3942d3acf'],
    ['Wi-Fi Smart Plug','Control compatible appliances with a smart plug.',899,1399,'photo-1523275335684-37898b6baf301558002038-1055907df827'],
    ['LED Desk Lamp','Adjustable desk lighting for reading and working.',999,1599,'photo-1523275335684-37898b6baf301507473885765-e6ed057f782c'],
    ['Gaming Controller','Comfortable controller for compatible games.',1999,2799,'photo-1523275335684-37898b6baf301592840496694-26d035b52b48'],
    ['Bluetooth Keyboard','Slim wireless keyboard for everyday typing.',1299,1899,'photo-1523275335684-37898b6baf301587829741301-dc798b83add3'],
    ['Action Camera Mini','Compact camera for travel and outdoor clips.',4999,6999,'photo-1523275335684-37898b6baf301516035069371-29a1b244cc32'],
    ['Digital Alarm Clock','Easy-to-read digital clock for your bedside.',699,1099,'photo-1523275335684-37898b6baf301508057198894-247b23fe5ade'],
    ['USB-C Hub 7-in-1','Add useful ports to your laptop with one hub.',1599,2299,'photo-1523275335684-37898b6baf301625842268584-8f3296236761'],
    ['Smart LED Bulb','Dimmable smart lighting for your room.',599,999,'photo-1523275335684-37898b6baf301507473885765-e6ed057f782c']
  ],
  'Fashion': [
    ['Everyday Classic Sneakers','Versatile casual sneakers for everyday use.',1299,2199,'photo-1523275335684-37898b6baf301542291026-7eec264c27ff'],
    ['Everyday Canvas Backpack','Lightweight backpack with room for daily essentials.',1099,1699,'photo-1523275335684-37898b6baf301553062407-98eeb64c6a62'],
    ['Classic Cotton T-Shirt','Soft cotton tee for comfortable everyday styling.',499,899,'photo-1523275335684-37898b6baf301521572163474-6864f9cf17ab'],
    ['Relaxed Fit Jeans','Easy-to-style denim with a comfortable fit.',1199,1899,'photo-1523275335684-37898b6baf301542272604-787c3835535d'],
    ['Casual Running Shoes','Lightweight shoes for walks and daily activity.',1599,2499,'photo-1523275335684-37898b6baf30 ფეხ'],
    ['Everyday Analog Watch','A clean classic watch for casual and formal looks.',1499,2299,'photo-1523275335684-37898b6baf301524592094714-0f0654e20314'],
    ['Leatherette Wallet','A compact wallet with useful card slots.',499,899,'photo-1523275335684-37898b6baf301627123424574-724758594e93'],
    ['Minimal Crossbody Bag','A practical small bag for daily essentials.',899,1399,'photo-1523275335684-37898b6baf301548036328-c9fa89d128fa'],
    ['Printed Casual Shirt','A versatile printed shirt for weekend outfits.',899,1399,'photo-1523275335684-37898b6baf301596755094514-f87e34085b2c'],
    ['Women Everyday Kurta','Comfortable kurta for everyday wear.',999,1599,'photo-1523275335684-37898b6baf301583391733956-6c78276477e3'],
    ['Classic Aviator Sunglasses','Timeless sunglasses for sunny days.',699,1199,'photo-1523275335684-37898b6baf301511499767150-a48a237f0083'],
    ['Lightweight Hoodie','A soft layer for relaxed casual outfits.',1299,1999,'photo-1523275335684-37898b6baf301556821840-3a63f95609a7'],
    ['Sports Track Pants','Comfortable track pants for workouts and lounging.',899,1399,'photo-1523275335684-37898b6baf301506629905607-d9a0c1a3d5d1'],
    ['Everyday Belt','A simple belt to finish your everyday look.',399,699,'photo-1523275335684-37898b6baf301624222247344-550fb8d2b6f8'],
    ['Canvas Slip-On Shoes','Easy slip-on shoes for casual comfort.',999,1599,'photo-1523275335684-37898b6baf301525966222134-fcfa99b8ae77'],
    ['Structured Tote Bag','Roomy tote bag for work, shopping and travel.',1199,1799,'photo-1523275335684-37898b6baf301544816155-12df9643f363'],
    ['Cotton Casual Dress','An easy, comfortable dress for daily outings.',1399,2099,'photo-1523275335684-37898b6baf301515372039744-b8f02a3ae446'],
    ['Sports Cap','Adjustable cap for outdoor activities.',399,699,'photo-1523275335684-37898b6baf301588850561407-ed78c282e89b'],
    ['Formal Office Shirt','A smart shirt for office and special occasions.',1099,1699,'photo-1523275335684-37898b6baf301598033129183-c4f50c736f10'],
    ['Everyday Flip Flops','Lightweight flip flops for relaxed everyday use.',299,499,'photo-1523275335684-37898b6baf301603487742131-4160ec999306']
  ],
  'Home & Kitchen': [
    ['Minimal Ceramic Coffee Set','Elegant ceramic cups for your daily coffee ritual.',799,1199,'photo-1523275335684-37898b6baf301514228742587-6b1558fcca3d'],
    ['Stainless Steel Water Bottle','Reusable bottle to keep drinks close at hand.',499,799,'photo-1523275335684-37898b6baf301602143407151-7111542de6e8'],
    ['Non-stick Frying Pan','Everyday frying pan for convenient home cooking.',999,1499,'photo-1523275335684-37898b6baf301584990347449-a8c7c2c6e3e0'],
    ['Glass Food Storage Set','Keep pantry ingredients organised in clear containers.',899,1399,'photo-1523275335684-37898b6baf301603199506016-b9a594b593c0'],
    ['Cotton Bedsheet Set','Soft bedding set for a comfortable bedroom.',1299,1999,'photo-1523275335684-37898b6baf301631049307264-da0ec9d70304'],
    ['Decorative Table Lamp','Warm accent lighting for your home.',1199,1799,'photo-1523275335684-37898b6baf301507473885765-e6ed057f782c'],
    ['Kitchen Knife Set','Useful kitchen knives for everyday meal preparation.',799,1299,'photo-1523275335684-37898b6baf301593618998160-e34014e67546'],
    ['Ceramic Dinner Plates Set','Simple dinnerware for daily meals and guests.',999,1499,'photo-1523275335684-37898b6baf301603199506016-b9a594b593c0'],
    ['Insulated Lunch Box','Carry homemade meals conveniently.',699,1099,'photo-1523275335684-37898b6baf301607622750671-6cd9a99eabd2'],
    ['Cotton Cushion Covers','Refresh your sofa with soft cushion covers.',399,699,'photo-1523275335684-37898b6baf301584100936595-c0654b55a2e2'],
    ['Electric Kettle 1.5L','Boil water quickly for tea, coffee and more.',1299,1899,'photo-1523275335684-37898b6baf301594212699903-ec8a3eca50f5'],
    ['Hand Blender','A compact helper for mixing and blending.',1499,2199,'photo-1523275335684-37898b6baf301570222094114-d054a817e56b'],
    ['Laundry Storage Basket','Keep laundry organised with a roomy basket.',599,999,'photo-1523275335684-37898b6baf301631679706909-1844bbd07221'],
    ['Wall Clock Modern','A clean wall clock for living spaces.',699,1099,'photo-1523275335684-37898b6baf301563861826100-9cb868fdbe1c'],
    ['Microfiber Cleaning Set','Reusable cleaning cloths for everyday chores.',299,499,'photo-1523275335684-37898b6baf301585421514284-efb74c2b69ba'],
    ['Vacuum Insulated Flask','Keep beverages warm or cool while travelling.',799,1299,'photo-1523275335684-37898b6baf301602143407151-7111542de6e8'],
    ['Bamboo Chopping Board','A sturdy board for everyday food preparation.',499,799,'photo-1523275335684-37898b6baf301593113598332-cd288d649433'],
    ['Bathroom Organiser Shelf','Make better use of bathroom storage space.',899,1399,'photo-1523275335684-37898b6baf301620626011761-996317b8d101'],
    ['LED String Lights','Add a cosy glow to your room or balcony.',349,599,'photo-1523275335684-37898b6baf301507473885765-e6ed057f782c'],
    ['Foldable Laptop Table','A handy small table for work or breakfast.',1399,1999,'photo-1523275335684-37898b6baf301499933374294-4584851497cc']
  ],
  'Beauty': [
    ['GlowCare Skincare Kit','A simple skincare starter set for daily care.',999,1499,'photo-1523275335684-37898b6baf301608248543803-ba4f8c70ae0b'],
    ['Hydrating Face Moisturiser','Daily moisturiser for a soft, comfortable feel.',399,599,'photo-1523275335684-37898b6baf301608248543803-ba4f8c70ae0b'],
    ['Gentle Face Cleanser','A gentle daily cleanser for your skincare routine.',299,449,'photo-1523275335684-37898b6baf301608248543803-ba4f8c70ae0b'],
    ['Vitamin C Face Serum','Lightweight serum for a bright-looking skincare routine.',599,899,'photo-1523275335684-37898b6baf301601049541289-9b1b7bbbfe19'],
    ['Aloe Vera Gel','Multipurpose gel for a refreshing skincare step.',199,299,'photo-1523275335684-37898b6baf301608248543803-ba4f8c70ae0b'],
    ['Matte Lipstick Set','A selection of everyday shades for your makeup kit.',499,799,'photo-1523275335684-37898b6baf301586495777744-4413f21062fa'],
    ['Makeup Brush Set','Soft brushes for blending and applying makeup.',599,999,'photo-1523275335684-37898b6baf301522335789203-aabd1fc54bc9'],
    ['Daily Sunscreen SPF 50','Lightweight sunscreen for daily sun protection.',449,699,'photo-1523275335684-37898b6baf301556229010-6c3f2c9ca5f8'],
    ['Refreshing Toner','A refreshing step for a simple skincare routine.',349,549,'photo-1523275335684-37898b6baf301608248543803-ba4f8c70ae0b'],
    ['Nourishing Hair Oil','Hair oil for a regular hair-care routine.',249,399,'photo-1523275335684-37898b6baf30髮'],
    ['Shampoo and Conditioner Duo','A convenient hair-care pair for wash days.',499,749,'photo-1523275335684-37898b6baf30 shampoo'],
    ['Body Lotion','Daily body lotion with a smooth feel.',299,449,'photo-1523275335684-37898b6baf301608248543803-ba4f8c70ae0b'],
    ['Perfume Mist','A light fragrance mist for everyday use.',399,599,'photo-1523275335684-37898b6baf301594035910387-fea47794261f'],
    ['Compact Makeup Kit','A handy makeup collection for quick touch-ups.',899,1299,'photo-1523275335684-37898b6baf301522335789203-aabd1fc54bc9'],
    ['Nail Polish Combo','A colourful set for at-home nail styling.',299,499,'photo-1523275335684-37898b6baf301604654894610-df63bc536371'],
    ['Face Sheet Mask Pack','Easy-to-use sheet masks for a pampering session.',249,399,'photo-1523275335684-37898b6baf301608248543803-ba4f8c70ae0b'],
    ['Lip Balm Duo','Everyday lip care in a convenient two-pack.',199,299,'photo-1523275335684-37898b6baf301586495777744-4413f21062fa'],
    ['Hair Styling Comb Set','Useful combs for everyday hair styling.',199,349,'photo-1523275335684-37898b6baf301522335789203-aabd1fc54bc9'],
    ['Makeup Vanity Pouch','Keep beauty essentials together while travelling.',349,549,'photo-1523275335684-37898b6baf30 makeup'],
    ['Under-eye Gel Cream','A lightweight addition to your daily skincare routine.',499,749,'photo-1523275335684-37898b6baf301601049541289-9b1b7bbbfe19']
  ],
  'Books': [
    ['The Art of Focus','A practical book about building better habits.',499,699,'photo-1523275335684-37898b6baf301544947950-fa07a98d237f'],
    ['Atomic Habits Workbook','A guided workbook for building consistent habits.',399,599,'photo-1523275335684-37898b6baf301544947950-fa07a98d237f'],
    ['The Beginner Guide to Coding','A friendly introduction to programming concepts.',549,799,'photo-1523275335684-37898b6baf30151282 задач'],
    ['Everyday English Grammar','A useful reference for improving English grammar.',299,449,'photo-1523275335684-37898b6baf301544947950-fa07a98d237f'],
    ['The Creative Thinking Book','Exercises and ideas to develop creative thinking.',399,599,'photo-1523275335684-37898b6baf30151282 задач'],
    ['Introduction to Python','Learn Python basics with beginner-friendly examples.',599,899,'photo-1523275335684-37898b6baf30151282 задач'],
    ['Database Systems Made Simple','Understand databases, SQL and data modelling.',649,949,'photo-1523275335684-37898b6baf301544947950-fa07a98d237f'],
    ['The Student Study Planner','A practical planner for assignments and revision.',249,399,'photo-1523275335684-37898b6baf301544947950-fa07a98d237f'],
    ['Financial Basics for Beginners','An accessible introduction to saving and budgeting.',349,549,'photo-1523275335684-37898b6baf30151282 задач'],
    ['Short Stories Collection','A collection of engaging short stories for readers.',299,449,'photo-1523275335684-37898b6baf301544947950-fa07a98d237f'],
    ['Web Development Essentials','Learn the foundations of HTML, CSS and JavaScript.',599,899,'photo-1523275335684-37898b6baf30151282 задач'],
    ['The Art of Communication','Practical ideas for clear and confident communication.',399,599,'photo-1523275335684-37898b6baf301544947950-fa07a98d237f'],
    ['Machine Learning Basics','A beginner introduction to machine learning concepts.',699,999,'photo-1523275335684-37898b6baf30151282 задач'],
    ['Mystery at Midnight','An engaging mystery novel full of unexpected turns.',349,499,'photo-1523275335684-37898b6baf301544947950-fa07a98d237f'],
    ['The Daily Motivation Journal','A journal for reflections, goals and gratitude.',299,449,'photo-1523275335684-37898b6baf301544947950-fa07a98d237f'],
    ['Operating Systems Explained','Understand processes, memory and operating systems.',649,949,'photo-1523275335684-37898b6baf30151282 задач'],
    ['Data Structures and Algorithms','A practical guide to core data structures and algorithms.',699,999,'photo-1523275335684-37898b6baf30151282 задач'],
    ['The World Atlas Book','Explore countries, maps and fascinating places.',799,1199,'photo-1523275335684-37898b6baf301544947950-fa07a98d237f'],
    ['Healthy Cooking at Home','Simple recipes and ideas for everyday home cooking.',449,699,'photo-1523275335684-37898b6baf301544947950-fa07a98d237f'],
    ['The Confidence Journal','Prompts and activities for personal growth.',299,449,'photo-1523275335684-37898b6baf301544947950-fa07a98d237f']
  ]
};

(async () => {
  const db = await mysql.createConnection({host:process.env.DB_HOST||'localhost',user:process.env.DB_USER||'root',password:process.env.DB_PASSWORD||'',database:process.env.DB_NAME||'shopverse'});
  const hash = await bcrypt.hash('Admin@123',12);
  await db.query("INSERT INTO users(name,email,password_hash,phone,role) VALUES('ShopVerse Admin','admin@shopverse.local',?,'9999999999','ADMIN') ON DUPLICATE KEY UPDATE password_hash=VALUES(password_hash),role='ADMIN'",[hash]);
  let added = 0;
  for (const [category, items] of Object.entries(catalog)) {
    await db.query('INSERT IGNORE INTO categories(name) VALUES(?)',[category]);
    const [[cat]] = await db.query('SELECT category_id FROM categories WHERE name=?',[category]);
    for (const [name,description,price,mrp,image] of items) {
      const imageUrl = `https://images.unsplash.com/${imagePool[added % imagePool.length]}?auto=format&fit=crop&w=800&q=85`;
      const [existing] = await db.query('SELECT product_id FROM products WHERE category_id=? AND name=? LIMIT 1',[cat.category_id,name]);
      if (!existing.length) {
        await db.query("INSERT INTO products(category_id,name,description,price,mrp,stock_qty,image_url,status) VALUES(?,?,?,?,?,?,?,'AVAILABLE')",[cat.category_id,name,description,price,mrp,Math.floor(12+Math.random()*45),imageUrl]);
        added++;
      }
    }
  }
  await db.query("INSERT IGNORE INTO coupons(code,discount_percent,min_order,active) VALUES ('WELCOME10',10,999,TRUE),('SHOP200',15,1999,TRUE)");
  console.log(`Admin account ready: admin@shopverse.local / Admin@123`);
  console.log(`Catalog ready: 20 products in each of 6 categories. Added ${added} new products.`);
  await db.end();
})().catch(e=>{console.error(e);process.exit(1)});
