import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI as string;
if(!MONGODB_URI) throw new Error("MONGODB_URI is not set");

const globalWithMongoose = global as typeof globalThis & { 
    mongooseCache?: { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null };
};

const cache = (globalWithMongoose.mongooseCache ??= { conn: null, promise: null });

export async function connectDB() {
    if (cache.conn) return cache.conn;
    cache.promise ??= mongoose.connect(MONGODB_URI);
    try {
        cache.conn = await cache.promise;
    } catch (error) {
        cache.promise = null;
        throw error;
    }
    return cache.conn;
}