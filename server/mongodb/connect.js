import mongoose from "mongoose";

const connectDB = async (uri, dbName) => {
    if (!uri) {
        throw new Error(
            "MongoDB connection string is missing. Set MONGODB_URI in server/.env"
        );
    }

    const options = { dbName: dbName || undefined };

    try {
        await mongoose.connect(uri, options);
        console.log(
            `MongoDB connected${dbName ? ` (database: ${dbName})` : ""}`
        );
    } catch (err) {
        console.error("MongoDB connection error:", err.message);
        throw err;
    }
};

export default connectDB;
