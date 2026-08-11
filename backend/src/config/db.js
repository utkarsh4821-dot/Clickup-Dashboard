const mongoose = require('mongoose');
const env = require('./env');
const logger = require('../utils/logger');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(env.mongoUri, {
      serverSelectionTimeoutMS: 3000,
    });
    logger.info(`MongoDB Connected: ${conn.connection.host}`);
  } catch (err) {
    logger.warn(`Could not connect to MongoDB at ${env.mongoUri}: ${err.message}`);
    logger.info('Attempting fallback to MongoMemoryServer for seamless local execution...');
    try {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      const mongod = await MongoMemoryServer.create();
      const uri = mongod.getUri();
      const conn = await mongoose.connect(uri);
      logger.info(`In-Memory MongoDB Started & Connected: ${conn.connection.host}`);
    } catch (memErr) {
      logger.error(`Failed to initialize MongoDB Memory Server: ${memErr.message}`);
      process.exit(1);
    }
  }
};

module.exports = connectDB;
