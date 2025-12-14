const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const seedUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/jobcard', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing users (optional - remove if you want to keep existing data)
    // await User.deleteMany({});

    const users = [
      {
        name: 'Service Advisor',
        email: 'advisor@test.com',
        password: 'password123',
        role: 'Service Advisor'
      },
      {
        name: 'Technician',
        email: 'tech@test.com',
        password: 'password123',
        role: 'Technician'
      },
      {
        name: 'Cashier',
        email: 'cashier@test.com',
        password: 'password123',
        role: 'Cashier'
      },
      {
        name: 'Workshop Manager',
        email: 'manager@test.com',
        password: 'password123',
        role: 'Workshop Manager'
      }
    ];

    for (const userData of users) {
      const existingUser = await User.findOne({ email: userData.email });
      if (!existingUser) {
        const user = new User(userData);
        await user.save();
        console.log(`Created user: ${userData.email}`);
      } else {
        console.log(`User already exists: ${userData.email}`);
      }
    }

    console.log('Seed completed!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding users:', error);
    process.exit(1);
  }
};

seedUsers();

