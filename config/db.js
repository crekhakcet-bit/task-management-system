const mongoose = require('mongoose');

/**
 * Connects to MongoDB Atlas using the MONGO_URI environment variable.
 * Uses 'taskdb' as the database name.
 */
const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri || mongoUri === 'your_mongodb_atlas_connection_string') {
    console.warn(
      'Warning: MONGO_URI is not configured in .env. Please set a valid MongoDB Atlas connection string.'
    );
    return false;
  }

  try {
    const conn = await mongoose.connect(mongoUri, {
      dbName: 'taskdb',
    });
    console.log(`MongoDB Connected: ${conn.connection.host} (Database: ${conn.connection.name})`);
    return true;
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    return false;
  }
};

module.exports = connectDB;
