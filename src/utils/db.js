import mongoose from "mongoose";

const connect = async () => {
  try {
    console.log("Connecting to the database...");
    console.log("DATABASE_URL:", process.env.DATABASE_URL);
    await mongoose.connect(process.env.DATABASE_URL);
    console.log("Connected to the database!");

  } catch (error) {
    console.log(error);

    throw new Error("Connection failed!");
  }
};

export default connect;