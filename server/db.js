import mongoose from 'mongoose';

let inMemoryServer = null;

export async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
  } catch {
    console.log('MongoDB not available, starting in-memory MongoDB...');
    const { MongoMemoryServer } = await import('mongodb-memory-server');
    inMemoryServer = await MongoMemoryServer.create();
    const uri = inMemoryServer.getUri();
    await mongoose.connect(uri);
    console.log('Connected to in-memory MongoDB');
    await seedDB();
    console.log('Database seeded with sample data');
  }
}

async function seedDB() {
  const { default: User } = await import('./models/User.js');
  const { default: Product } = await import('./models/Product.js');

  await User.create([
    { name: 'Admin', email: 'admin@example.com', password: 'admin123', role: 'admin' },
    { name: 'User', email: 'user@example.com', password: 'user123', role: 'user' },
  ]);

  await Product.insertMany([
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
  ]);

  console.log('Admin: admin@example.com / admin123');
  console.log('User:  user@example.com / user123');
}

export async function disconnectDB() {
  await mongoose.disconnect();
  if (inMemoryServer) await inMemoryServer.stop();
}
