const mongoose = require('mongoose');

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri || !mongoUri.trim()) {
    throw new Error('MONGO_URI is missing in server/.env');
  }

  if (mongoUri.includes('<') || mongoUri.includes('>')) {
    throw new Error(
      'MONGO_URI still contains placeholder angle brackets (< or >). Remove them around your password in server/.env.'
    );
  }

  const conn = await mongoose.connect(mongoUri, {
    serverSelectionTimeoutMS: 10000,
  });

  console.log(
    `MongoDB connected: ${conn.connection.host} (database: ${conn.connection.name})`
  );
  return conn;
};

module.exports = connectDB;
