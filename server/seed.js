import 'dotenv/config';
import User from './models/User.js';
import Product from './models/Product.js';
import { connectDB, disconnectDB } from './db.js';

const products = [
  { name: 'Wireless Headphones', description: 'Premium noise-cancelling wireless headphones', price: 79.99, category: 'Electronics', stock: 50, image: '🎧' },
  { name: 'Running Shoes', description: 'Lightweight and comfortable running shoes', price: 129.99, category: 'Sports', stock: 30, image: '👟' },
  { name: 'Coffee Maker', description: 'Programmable 12-cup coffee maker', price: 49.99, category: 'Home', stock: 20, image: '☕' },
  { name: 'Backpack', description: 'Durable 40L travel backpack with USB port', price: 59.99, category: 'Accessories', stock: 40, image: '🎒' },
  { name: 'Smartwatch', description: 'Fitness tracker with heart rate monitor', price: 199.99, category: 'Electronics', stock: 25, image: '⌚' },
  { name: 'Yoga Mat', description: 'Non-slip exercise yoga mat', price: 29.99, category: 'Sports', stock: 60, image: '🧘' },
  { name: 'Desk Lamp', description: 'LED desk lamp with adjustable brightness', price: 39.99, category: 'Home', stock: 35, image: '💡' },
  { name: 'Sunglasses', description: 'Polarized UV400 protection sunglasses', price: 24.99, category: 'Accessories', stock: 45, image: '🕶️' },
  { name: 'Bluetooth Speaker', description: 'Portable waterproof bluetooth speaker', price: 44.99, category: 'Electronics', stock: 30, image: '🔊' },
  { name: 'Water Bottle', description: 'Insulated stainless steel water bottle 1L', price: 19.99, category: 'Sports', stock: 80, image: '🍶' },
];

async function seed() {
  try {
    await connectDB();

    await User.deleteMany({});
    await Product.deleteMany({});

    const admin = await User.create({
      name: 'Admin',
      email: 'admin@example.com',
      password: 'admin123',
      role: 'admin',
    });
    console.log('Admin created:', admin.email);

    const user = await User.create({
      name: 'User',
      email: 'user@example.com',
      password: 'user123',
      role: 'user',
    });
    console.log('User created:', user.email);

    await Product.insertMany(products);
    console.log(`${products.length} products seeded`);

    console.log('\nSeed complete!');
    console.log('Admin login: admin@example.com / admin123');
    console.log('User login:  user@example.com / user123');

    await disconnectDB();
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

seed();
