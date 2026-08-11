const app = require('./app');
const connectDB = require('./config/db');
const env = require('./config/env');
const logger = require('./utils/logger');
const Admin = require('./models/Admin');

const startServer = async () => {
  try {
    // 1. Connect to MongoDB (or memory fallback)
    await connectDB();

    // 2. Ensure default admin user is seeded
    const email = env.adminEmail.toLowerCase();
    const adminCount = await Admin.countDocuments();
    if (adminCount === 0) {
      logger.info(`No admin found. Seeding initial admin (${email})...`);
      const admin = new Admin({ email, password: env.adminPassword });
      await admin.save();
      logger.info(`Initial admin created with email: ${email}`);
    }

    // 3. Start Express server
    const PORT = env.port;
    app.listen(PORT, () => {
      logger.info(`Server running in ${env.nodeEnv} mode on port ${PORT}`);
      logger.info(`Backend API URL: http://localhost:${PORT}/api`);
    });
  } catch (err) {
    logger.error('Failed to start backend server:', err);
    process.exit(1);
  }
};

startServer();
