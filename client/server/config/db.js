
const mongoose = require('mongoose');

let connectionPromise = null;

const connectDB = async () => {
  // Already connected
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  // Connection is already in progress
  if (mongoose.connection.readyState === 2) {
    return connectionPromise || mongoose.connection.asPromise();
  }

  try {
    if (!process.env.MONGODB_URI) {
      throw new Error('MONGODB_URI is not defined');
    }

    connectionPromise = mongoose.connect(
      process.env.MONGODB_URI
    );

    await connectionPromise;

    console.log(
      `MongoDB Connected: ${mongoose.connection.host}`
    );

    return mongoose.connection;

  } catch (error) {
    connectionPromise = null;

    console.error(
      'MongoDB connection failed:',
      error.message
    );

    throw error;
  }
};

module.exports = connectDB;
