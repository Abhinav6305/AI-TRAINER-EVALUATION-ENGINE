import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/visionix'

mongoose.set('strictQuery', true)

let connectionPromise: Promise<typeof mongoose> | null = null

export function connectDB() {
  if (!connectionPromise) {
    connectionPromise = mongoose.connect(mongoUri, {
      maxPoolSize: 20,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    })
  }
  return connectionPromise
}

export async function healthCheck(): Promise<boolean> {
  if (mongoose.connection.readyState === 1) {
    return true
  }
  try {
    await connectDB()
    return mongoose.connection.readyState === 1
  } catch (error) {
    console.error('MongoDB health check failed:', error)
    return false
  }
}

export async function close() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect()
  }
}
