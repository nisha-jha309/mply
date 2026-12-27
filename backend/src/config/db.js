import mongoose from "mongoose";

// Cache connection across serverless invocations (Vercel)
let cached = globalThis.__mongooseConnection;
if (!cached) {
    cached = globalThis.__mongooseConnection = { conn: null, promise: null };
}

export async function connectDB() {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
        const err = new Error("MONGODB_URI environment variable is not configured.");
        err.statusCode = 500;
        err.code = "DB_CONFIG_ERROR";
        throw err;
    }

    if (cached.conn && mongoose.connection.readyState === 1) {
        return cached.conn;
    }

    if (!cached.promise) {
        cached.promise = mongoose
            .connect(uri, {
                bufferCommands: false,
                serverSelectionTimeoutMS: 8000,
            })
            .then((mongooseInstance) => mongooseInstance)
            .catch((err) => {
                cached.promise = null;
                throw err;
            });
    }

    cached.conn = await cached.promise;
    return cached.conn;
}
