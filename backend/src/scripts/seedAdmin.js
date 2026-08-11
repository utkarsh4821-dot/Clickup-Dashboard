const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Admin = require('../models/Admin');
const env = require('../config/env');
const logger = require('../utils/logger');

const seedAdmin = async () => {
  try {
    await connectDB();

    const email = env.adminEmail.toLowerCase();
    const password = env.adminPassword;

    let admin = await Admin.findOne({ email });
    if (admin) {
      logger.info(`Admin user with email ${email} already exists. Updating password...`);
      admin.password = password;
      await admin.save();
      logger.info(`Admin password successfully updated.`);
    } else {
      admin = new Admin({ email, password });
      await admin.save();
      logger.info(`Admin user (${email}) created successfully.`);
    }

    process.exit(0);
  } catch (err) {
    logger.error(`Failed to seed admin user: ${err.message}`);
    process.exit(1);
  }
};

seedAdmin();
