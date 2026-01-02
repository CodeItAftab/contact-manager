const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: "contact_manager",
    });
    console.log(`🚀 Database connected.`);
  } catch (err) {
    console.error(`❌ Database connection error: ${err.message}`);
  }
};

module.exports = { connectDB };
