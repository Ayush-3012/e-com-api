import mongoose from "mongoose";

const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI)
      throw new Error("MONGO_URI is not defined in environment variables");

    const connectionInstance = await mongoose.connect(process.env.MONGO_URI);
    console.log(
      `\n MongoDB connected to ${connectionInstance.connection.name} !! DB HOST: ${connectionInstance.connection.host}`
    );
  } catch (error) {
    console.log("MongoDB connection failed: ", error);
    process.exit(1);
  }
};

export default connectDB;
