import { createClient } from "@sanity/client";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

process.loadEnvFile(".env.local");

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const token = process.env.SANITY_API_TOKEN;
if (!token) {
  console.error("❌ SANITY_API_TOKEN is not set in .env.local");
  process.exit(1);
}

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "0ntaxx0c",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-03-20",
  token,
  useCdn: false,
});

// ── Categories ──────────────────────────────────────────────────────────────
const categories = [
  { title: "Smartphones",             slug: "smartphones" },
  { title: "Laptops & Computers",     slug: "laptops-computers" },
  { title: "Audio & Headphones",      slug: "audio-headphones" },
  { title: "Gaming",                  slug: "gaming" },
  { title: "Smart Home",              slug: "smart-home" },
  { title: "Cameras",                 slug: "cameras" },
  { title: "Accessories & Wearables", slug: "accessories-wearables" },
  { title: "Home Appliances",         slug: "home-appliances" },
];

// ── Brands ───────────────────────────────────────────────────────────────────
const brands = [
  { title: "Apple",         slug: "apple" },
  { title: "Samsung",       slug: "samsung" },
  { title: "Sony",          slug: "sony" },
  { title: "LG",            slug: "lg" },
  { title: "Amazon",        slug: "amazon" },
  { title: "Canon",         slug: "canon" },
  { title: "Panasonic",     slug: "panasonic" },
  { title: "Xiaomi",        slug: "xiaomi" },
  { title: "ASUS",          slug: "asus" },
  { title: "JBL",           slug: "jbl" },
  { title: "Realme",        slug: "realme" },
  { title: "Haier",         slug: "haier" },
  { title: "Mpow",          slug: "mpow" },
  { title: "Sujata",        slug: "sujata" },
  { title: "Crompton",      slug: "crompton" },
  { title: "Eureka Forbes", slug: "eureka-forbes" },
  { title: "AMSTRAD",       slug: "amstrad" },
];

// ── Products ─────────────────────────────────────────────────────────────────
const products = [
  { image: "product_1.png",  name: "Apple iPhone 16 Pro Max",            price: 1199, discount: 0,  stock: 40,  status: "new",  variant: "gadget",     isFeatured: true,  category: "smartphones",           brand: "apple" },
  { image: "product_2.jpg",  name: "Amazon Echo Dot 4th Gen",            price: 49,   discount: 10, stock: 100, status: "hot",  variant: "gadget",     isFeatured: false, category: "smart-home",            brand: "amazon" },
  { image: "product_3.png",  name: "Mpow H7 Wired On-Ear Headphones",   price: 29,   discount: 0,  stock: 75,  status: "hot",  variant: "gadget",     isFeatured: false, category: "audio-headphones",      brand: "mpow" },
  { image: "product_4.png",  name: "Apple Watch Ultra 2",                price: 799,  discount: 0,  stock: 25,  status: "new",  variant: "gadget",     isFeatured: true,  category: "accessories-wearables", brand: "apple" },
  { image: "product_5.png",  name: "Amstrad 7kg Front Load Washer",      price: 499,  discount: 5,  stock: 20,  status: "new",  variant: "appliances", isFeatured: false, category: "home-appliances",       brand: "amstrad" },
  { image: "product_6.png",  name: "LG 43-inch Full HD LED TV",          price: 349,  discount: 10, stock: 30,  status: "hot",  variant: "appliances", isFeatured: false, category: "smart-home",            brand: "lg" },
  { image: "product_7.png",  name: "Crompton 48-inch BLDC Ceiling Fan",  price: 129,  discount: 0,  stock: 45,  status: "new",  variant: "appliances", isFeatured: false, category: "home-appliances",       brand: "crompton" },
  { image: "product_8.png",  name: "ASUS Vivo AIO 24 All-in-One PC",    price: 699,  discount: 8,  stock: 20,  status: "hot",  variant: "gadget",     isFeatured: false, category: "laptops-computers",     brand: "asus" },
  { image: "product_9.png",  name: "Sujata Powermatic Juicer Mixer",    price: 89,   discount: 0,  stock: 60,  status: "new",  variant: "appliances", isFeatured: false, category: "home-appliances",       brand: "sujata" },
  { image: "product_10.png", name: "JBL Clip 3 Portable Speaker",        price: 79,   discount: 15, stock: 80,  status: "sale", variant: "gadget",     isFeatured: false, category: "audio-headphones",      brand: "jbl" },
  { image: "product_11.png", name: "Apple Mac Mini M4",                  price: 599,  discount: 0,  stock: 25,  status: "new",  variant: "gadget",     isFeatured: true,  category: "laptops-computers",     brand: "apple" },
  { image: "product_12.png", name: "Eureka Forbes Trendy Zip Vacuum",    price: 79,   discount: 10, stock: 35,  status: "hot",  variant: "appliances", isFeatured: false, category: "home-appliances",       brand: "eureka-forbes" },
  { image: "product_13.png", name: "Xiaomi Mi Notebook Pro 15",          price: 799,  discount: 5,  stock: 30,  status: "new",  variant: "gadget",     isFeatured: false, category: "laptops-computers",     brand: "xiaomi" },
  { image: "product_14.png", name: "Samsung Galaxy S25 Ultra",           price: 1299, discount: 5,  stock: 35,  status: "new",  variant: "gadget",     isFeatured: true,  category: "smartphones",           brand: "samsung" },
  { image: "product_15.png", name: "Realme C65 5G",                      price: 179,  discount: 0,  stock: 90,  status: "new",  variant: "gadget",     isFeatured: false, category: "smartphones",           brand: "realme" },
  { image: "product_16.png", name: "Sony WH-CH520 Wireless Headphones",  price: 59,   discount: 10, stock: 70,  status: "hot",  variant: "gadget",     isFeatured: false, category: "audio-headphones",      brand: "sony" },
  { image: "product_17.png", name: "Haier 8kg Top Load Washing Machine", price: 379,  discount: 8,  stock: 25,  status: "sale", variant: "appliances", isFeatured: false, category: "home-appliances",       brand: "haier" },
  { image: "product_18.png", name: "LG 260L Double Door Refrigerator",   price: 599,  discount: 12, stock: 15,  status: "sale", variant: "appliances", isFeatured: false, category: "home-appliances",       brand: "lg" },
  { image: "product_19.png", name: "LG 655L Side-by-Side Refrigerator",  price: 1299, discount: 10, stock: 10,  status: "hot",  variant: "appliances", isFeatured: true,  category: "home-appliances",       brand: "lg" },
  { image: "product_20.png", name: "Xiaomi 55-inch 4K Smart TV",         price: 499,  discount: 15, stock: 20,  status: "sale", variant: "appliances", isFeatured: false, category: "smart-home",            brand: "xiaomi" },
  { image: "product_21.png", name: "Apple AirPods 3rd Generation",       price: 169,  discount: 0,  stock: 85,  status: "new",  variant: "gadget",     isFeatured: true,  category: "audio-headphones",      brand: "apple" },
  { image: "product_22.png", name: "Canon EOS 250D DSLR Camera",         price: 649,  discount: 0,  stock: 20,  status: "new",  variant: "gadget",     isFeatured: false, category: "cameras",               brand: "canon" },
  { image: "product_23.png", name: "Panasonic MX-AC400 Blender",         price: 69,   discount: 5,  stock: 55,  status: "new",  variant: "appliances", isFeatured: false, category: "home-appliances",       brand: "panasonic" },
];

const descriptions = {
  "Apple iPhone 16 Pro Max":            "6.9-inch Super Retina XDR display, A18 Pro chip, 48MP Fusion camera system with 5x optical zoom, Desert Titanium finish, and USB-C connectivity.",
  "Amazon Echo Dot 4th Gen":            "Compact spherical smart speaker with improved bass, built-in Alexa voice assistant, and Zigbee smart home hub to control compatible lights and thermostats.",
  "Mpow H7 Wired On-Ear Headphones":   "Comfortable wired on-ear headphones with 40mm dynamic drivers, foldable design, built-in microphone, and universal 3.5mm audio jack for music and calls.",
  "Apple Watch Ultra 2":                "49mm titanium case, 2000-nit always-on Retina display, precision dual-frequency GPS, customizable Action button, and up to 60-hour battery for extreme activities.",
  "Amstrad 7kg Front Load Washer":      "7kg front-loading washing machine with 15 wash programs, 1400 RPM spin speed, A+++ energy rating, child lock, and LED control panel for effortless laundry.",
  "LG 43-inch Full HD LED TV":          "43-inch Full HD LED TV with HDR10, a7 Lite AI processor, WebOS smart platform, HDMI and USB ports, and ultra-slim bezel for an immersive viewing experience.",
  "Crompton 48-inch BLDC Ceiling Fan":  "48-inch 3-blade BLDC ceiling fan with aerodynamic design, remote control, 5-speed settings, low energy consumption, anti-rust coating, and silent motor operation.",
  "ASUS Vivo AIO 24 All-in-One PC":    "24-inch FHD all-in-one desktop with Intel Core i5, 8GB RAM, 512GB SSD, wireless keyboard and mouse, HD webcam, and Windows 11 Home for home and office use.",
  "Sujata Powermatic Juicer Mixer":    "900W centrifugal juicer with 3-speed control, stainless steel filter basket, wide feed chute, large pulp container, non-drip spout, and overload protection.",
  "JBL Clip 3 Portable Speaker":        "Waterproof and dustproof (IPX7) Bluetooth speaker with integrated carabiner clip, 10-hour battery life, speakerphone, and bold JBL signature sound.",
  "Apple Mac Mini M4":                  "Compact desktop with Apple M4 chip, 16GB unified memory, 256GB SSD, three Thunderbolt 4 ports, HDMI 2.1, Wi-Fi 6E, and macOS Sequoia for pro-level performance.",
  "Eureka Forbes Trendy Zip Vacuum":    "1000W compact canister vacuum cleaner with 1.5L dust bag, powerful cyclonic suction, multiple cleaning attachments, and ergonomic handle for easy household cleaning.",
  "Xiaomi Mi Notebook Pro 15":          "15.6-inch FHD IPS anti-glare display with pop-up 1080p webcam, Intel Core i7, 16GB LPDDR4X RAM, 512GB NVMe SSD, and backlit keyboard for work and creativity.",
  "Samsung Galaxy S25 Ultra":           "6.9-inch QHD+ Dynamic AMOLED 2X, Snapdragon 8 Elite, 200MP quad-camera system, built-in titanium S Pen, 5000mAh battery, and Galaxy AI for smarter productivity.",
  "Realme C65 5G":                      "6.67-inch FHD+ display, 50MP + 2MP dual rear camera, Dimensity 6300 chipset, 5000mAh battery with 45W fast charging, and 5G connectivity in a refreshing mint green.",
  "Sony WH-CH520 Wireless Headphones":  "Lightweight wireless on-ear headphones with 50-hour battery life, multi-point Bluetooth pairing, quick charge (3 min = 1.5 hrs), and 30mm drivers for clear audio.",
  "Haier 8kg Top Load Washing Machine": "8kg fully automatic top-load washer with 8 wash programs, transparent soft-close lid, wizard wash function, memory backup power, and anti-vibration design.",
  "LG 260L Double Door Refrigerator":   "260L frost-free double door refrigerator with Smart Inverter Compressor, multi-air flow cooling, toughened glass shelves, and 10-year compressor warranty.",
  "LG 655L Side-by-Side Refrigerator":  "655L side-by-side refrigerator with InstaView Door-in-Door, craft ice maker, water and ice dispenser, Door Cooling+ technology, and Smart Diagnosis via Wi-Fi.",
  "Xiaomi 55-inch 4K Smart TV":         "55-inch 4K Ultra HD LED smart TV with Dolby Vision & Atmos, Android TV, Google Assistant, Chromecast built-in, far-field mic, and 60Hz refresh rate.",
  "Apple AirPods 3rd Generation":       "Spatial audio with dynamic head tracking, Adaptive EQ, IPX4 sweat and water resistance, force sensor controls, and up to 30-hour total battery with MagSafe Charging Case.",
  "Canon EOS 250D DSLR Camera":         "24.1MP APS-C CMOS sensor, DIGIC 8 image processor, 4K video recording, Dual Pixel CMOS AF, 3-inch vari-angle touchscreen, and 18-55mm IS STM kit lens included.",
  "Panasonic MX-AC400 Blender":         "550W 3-speed blender with 1.3L borosilicate glass jar, stainless steel blades, separate dry-grinding mill attachment, anti-drip system, and overload protection.",
};

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

async function uploadImage(imagePath) {
  const imageBuffer = fs.readFileSync(imagePath);
  const ext = path.extname(imagePath).slice(1);
  const asset = await client.assets.upload("image", imageBuffer, {
    filename: path.basename(imagePath),
    contentType: `image/${ext === "jpg" ? "jpeg" : ext}`,
  });
  return asset._id;
}

async function run() {
  console.log("🚀 Starting Voltix product seed...\n");

  // 1. Create categories
  console.log("📁 Creating categories...");
  const categoryMap = {};
  for (const cat of categories) {
    const existing = await client.fetch(`*[_type == "category" && slug.current == $slug][0]._id`, { slug: cat.slug });
    if (existing) {
      categoryMap[cat.slug] = existing;
      console.log(`  ✓ Category exists: ${cat.title}`);
    } else {
      const doc = await client.create({ _type: "category", title: cat.title, slug: { _type: "slug", current: cat.slug } });
      categoryMap[cat.slug] = doc._id;
      console.log(`  + Created: ${cat.title}`);
    }
  }

  // 2. Create brands
  console.log("\n🏷️  Creating brands...");
  const brandMap = {};
  for (const brand of brands) {
    const existing = await client.fetch(`*[_type == "brand" && slug.current == $slug][0]._id`, { slug: brand.slug });
    if (existing) {
      brandMap[brand.slug] = existing;
      console.log(`  ✓ Brand exists: ${brand.title}`);
    } else {
      const doc = await client.create({ _type: "brand", title: brand.title, slug: { _type: "slug", current: brand.slug } });
      brandMap[brand.slug] = doc._id;
      console.log(`  + Created: ${brand.title}`);
    }
  }

  // 3. Upload images & create products
  console.log("\n📦 Creating products...");
  const imagesDir = path.join(__dirname, "images", "products");

  for (const p of products) {
    const existing = await client.fetch(`*[_type == "product" && slug.current == $slug][0]._id`, { slug: slugify(p.name) });
    if (existing) {
      console.log(`  ✓ Product exists: ${p.name}`);
      continue;
    }

    const imagePath = path.join(imagesDir, p.image);
    console.log(`  ↑ Uploading image for: ${p.name}`);
    const imageAssetId = await uploadImage(imagePath);

    await client.create({
      _type: "product",
      name: p.name,
      slug: { _type: "slug", current: slugify(p.name) },
      description: descriptions[p.name] || "",
      price: p.price,
      discount: p.discount,
      stock: p.stock,
      status: p.status,
      variant: p.variant,
      isFeatured: p.isFeatured,
      images: [{ _type: "image", _key: imageAssetId, asset: { _type: "reference", _ref: imageAssetId } }],
      categories: [{ _type: "reference", _ref: categoryMap[p.category] }],
      brand: { _type: "reference", _ref: brandMap[p.brand] },
    });

    console.log(`  ✅ Created: ${p.name} — $${p.price}`);
  }

  console.log("\n🎉 Done! All products are live on Voltix.");
}

run().catch((err) => {
  console.error("❌ Error:", err.message);
  process.exit(1);
});
