const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    // MongoDB connection options
    const options = {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 30000, // 30 seconds
      socketTimeoutMS: 45000, // 45 seconds
      family: 4, // Use IPv4, skip trying IPv6
      maxPoolSize: 10, // Maintain up to 10 socket connections
      serverSelectionTimeoutMS: 5000, // Keep trying to send operations for 5 seconds
      socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
      bufferMaxEntries: 0, // Disable mongoose buffering
      bufferCommands: false, // Disable mongoose buffering
    };

    // Connect to MongoDB
    const conn = await mongoose.connect(process.env.MONGODB_URI, options);

    console.log(`✅ MongoDB Connected Successfully!`);
    console.log(`📍 Host: ${conn.connection.host}`);
    console.log(`🗄️  Database: ${conn.connection.name}`);
    console.log(`🚀 Connection State: ${conn.connection.readyState}`);

    // Connection event listeners
    mongoose.connection.on("connected", () => {
      console.log("📊 Mongoose connected to MongoDB");
    });

    mongoose.connection.on("error", (err) => {
      console.error("❌ Mongoose connection error:", err);
    });

    mongoose.connection.on("disconnected", () => {
      console.log("⚠️  Mongoose disconnected from MongoDB");
    });

    // Graceful shutdown
    process.on("SIGINT", async () => {
      try {
        await mongoose.connection.close();
        console.log("👋 Mongoose connection closed through app termination");
        process.exit(0);
      } catch (error) {
        console.error("❌ Error during graceful shutdown:", error);
        process.exit(1);
      }
    });

    return conn;
  } catch (error) {
    console.error("❌ MongoDB Connection Failed!");
    console.error("🔍 Error Details:", error.message);

    // Enhanced error messages for common issues
    if (error.message.includes("ENOTFOUND")) {
      console.error(
        "🌐 Network Error: Check your internet connection and MongoDB URI"
      );
    } else if (error.message.includes("authentication failed")) {
      console.error(
        "🔐 Authentication Error: Check your MongoDB username and password"
      );
    } else if (error.message.includes("ECONNREFUSED")) {
      console.error("🔌 Connection Refused: Make sure MongoDB is running");
    }

    // Exit with failure
    process.exit(1);
  }
};

// Export the connection function
module.exports = connectDB;
