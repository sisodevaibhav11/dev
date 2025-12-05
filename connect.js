import mongoose from 'mongoose';

/**
 * Connects to MongoDB using Mongoose.
 * @param {string} url - MongoDB connection string
 */
export async function connectToMongoDB(url) {
    try {
        // mongoose v6+ doesn't require useNewUrlParser or useUnifiedTopology options
        await mongoose.connect(url);
        console.log('✅ Connected to MongoDB successfully');
    } catch (error) {
        console.error('❌ Error connecting to MongoDB:', error.message);
        process.exit(1); // Exit process if DB connection fails
    }
}
