import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { User } from '../server/models/User';

dotenv.config();

const MONGO_URI = process.env['MONGO_URI'] || '';

if (!MONGO_URI) {
  console.error('❌ MONGO_URI is missing in .env');
  process.exit(1);
}

async function checkUsers() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected.');

    const users = await User.find({});
    
    console.log('\n📊 User Registry:');
    if (users.length === 0) {
      console.log('   No users found.');
    } else {
      console.table(users.map(u => ({
        id: u._id.toString(),
        name: u.name,
        email: u.email,
        role: u.role,
        created: u.createdAt
      })));
    }

    console.log('\n✅ Done.');
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

checkUsers();
