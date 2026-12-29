require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");

const products = [
  { name: "Ceramic Mug", price: 1200, category: "Kitchen", image: "https://picsum.photos/400/400?random=1", description: "A hand-thrown ceramic mug with a smooth glaze. It holds 12 oz and is safe for the microwave and dishwasher.", stock: 12 },
  { name: "Silver Ring", price: 3500, category: "Jewelry", image: "https://picsum.photos/400/400?random=2", description: "A simple handmade ring in polished sterling silver, made to last for years.", stock: 8 },
  { name: "Soy Candle", price: 900, category: "Home Decor", image: "https://picsum.photos/400/400?random=3", description: "A hand-poured soy candle with a soft vanilla scent and a cotton wick.", stock: 20 },
  { name: "Woven Basket", price: 2200, category: "Home Decor", image: "https://picsum.photos/400/400?random=4", description: "A sturdy basket woven by hand from natural fibres, great for storage.", stock: 6 },
  { name: "Leather Wallet", price: 2800, category: "Accessories", image: "https://picsum.photos/400/400?random=5", description: "A slim wallet in soft leather with room for cards and cash.", stock: 3 },
  { name: "Wall Art Print", price: 1500, category: "Home Decor", image: "https://picsum.photos/400/400?random=6", description: "A hand-drawn art print on thick paper, ready to frame.", stock: 15 },
  { name: "Knit Scarf", price: 1900, category: "Accessories", image: "https://picsum.photos/400/400?random=7", description: "A warm scarf knitted by hand from soft wool yarn.", stock: 10 },
  { name: "Wooden Tray", price: 2400, category: "Kitchen", image: "https://picsum.photos/400/400?random=8", description: "A carved wooden tray, perfect for serving or as a table centrepiece.", stock: 4 },
  { name: "Glass Vase", price: 1700, category: "Home Decor", image: "https://picsum.photos/400/400?random=9", description: "A hand-blown glass vase in a soft green tint.", stock: 9 },
  { name: "Wool Blanket", price: 4200, category: "Home Decor", image: "https://picsum.photos/400/400?random=10", description: "A thick woven wool blanket for cold evenings.", stock: 5 },
  { name: "Brass Keychain", price: 600, category: "Jewelry", image: "https://picsum.photos/400/400?random=11", description: "A small brass keychain, polished by hand.", stock: 0 }
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 });
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log(products.length + " products added");
  await mongoose.disconnect();
}

seed().catch(function (error) {
  console.log("Seed failed: " + error.message);
  process.exit(1);
});
