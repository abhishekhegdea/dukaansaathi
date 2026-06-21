const mongoose = require('mongoose');

const uri = 'mongodb://atlas-sql-69b449f44a19d00d51671027-a2xiet.a.query.mongodb.net/DukaanSaathi?ssl=true&authSource=admin';

async function test() {
  console.log('Testing connection to:', uri);
  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000
    });
    console.log('Successfully connected to MongoDB!');
    process.exit(0);
  } catch (err) {
    console.error('Failed to connect to MongoDB:', err);
    process.exit(1);
  }
}

test();
