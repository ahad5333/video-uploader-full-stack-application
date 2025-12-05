import mongoose from "mongoose";
import { cache } from "react";
const MONGODB_URL = process.env.MONGODB_URL!

if (!MONGODB_URL) {
    throw new Error("Please  define mongo_url in env variables");


}

let cached = global.mongoose

if (!cached) {
    cached = global.mongoose = { conn: null, promise: null }
}

export async function connectToDatabase() {
    // if connectin it will return connection of mongodb
    if (cached.conn) {
        return cached.conn
    }

    // it is like connection is on the way like in that way we use this 

    if (!cached.promise) {
        const opts = {

            bufferCommands: true,
            maxPoolSize: 10
        }
        mongoose
            .connect(MONGODB_URL, opts)
            .then(() => mongoose.connection)

    }
    try {
        cached.conn = await cached.promise
    }
    catch (error) {
        cached.promise = null
        throw error


    }
    return cached.conn

}



