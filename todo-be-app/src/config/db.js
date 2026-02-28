import mongoose from "mongoose";

const connectDB = async (dbName = process.env.DB_NAME) => {
  const URI = `${process.env.MONGO_URI}/${dbName}`;
  const uri = process.env.MONGO_URI;
  try {
    const conn = await mongoose.connect(uri);
    console.info(`MongoDB connected from Local Node, ${conn.connection.host}`);
    console.info(`MongoDB, ${dbName}`);
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
