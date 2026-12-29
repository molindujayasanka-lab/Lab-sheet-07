import mongoose from "mongoose";

// Helps prevent query operators supplied by untrusted objects from being
// interpreted as MongoDB operators.
mongoose.set("sanitizeFilter", true);

export async function connectDB() {
  await mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 5000
  });
  console.log(`Connected to MongoDB database "${mongoose.connection.name}"`);
}
