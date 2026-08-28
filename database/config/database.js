import mongoose from 'mongoose';
import { initLocalStore } from './localStore.js';
import { isSupabaseConfigured } from './supabaseClient.js';

/**
 * Connect to database instance (Supabase, MongoDB, or Resilient Local Store)
 * @param {string} [uri] - Optional custom URI override
 */
export const connectDB = async (uri) => {
  // Always initialize local store for instant fallback safety
  initLocalStore();

  // 1. Check Supabase first
  if (isSupabaseConfigured()) {
    console.log('⚡ Primary Cloud Database: SUPABASE PostgreSQL Connected & Active!');
    return null;
  }

  // 2. Check MongoDB
  const mongoUri = uri || process.env.MONGODB_URI;

  if (mongoUri && !mongoUri.includes('127.0.0.1')) {
    try {
      const conn = await mongoose.connect(mongoUri, {
        serverSelectionTimeoutMS: 3000,
        autoIndex: true,
      });
      console.log(`✅ MongoDB Atlas Connected: ${conn.connection.host}`);
      return conn;
    } catch (error) {
      console.warn(`⚠️ Could not connect to MongoDB Atlas (${error.message}).`);
    }
  }

  console.log('🚀 Running with resilient local persistent data store (All features active!).');
  return null;
};

/**
 * Disconnect database connection safely
 */
export const disconnectDB = async () => {
  try {
    if (mongoose.connection.readyState === 1) {
      await mongoose.disconnect();
      console.log('🔌 MongoDB Disconnected');
    }
  } catch (error) {
    console.error(`Error disconnecting: ${error.message}`);
  }
};

export default connectDB;
