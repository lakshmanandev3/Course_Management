const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);

    console.log("MongoDB connected successfully");
  } catch (err) {
    console.error(" Database connection failed", err.message);
   
  }
};



module.exports = connectDB;
