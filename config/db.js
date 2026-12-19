
const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const mongoUri = process.env.MONGO_URI;

        if (!mongoUri) {
            throw new Error('MONGO_URI is missing in .env file');
        }

        const conn = await mongoose.connect(mongoUri);

        console.log('=================================');
        console.log('MongoDB Connected Successfully!');
        console.log(`Host: ${conn.connection.host}`);
        console.log(`Database: ${conn.connection.name}`);
        console.log('=================================');

        return true;

    } catch (error) {
        console.error('MongoDB Connection Failed!');
        console.error(error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
