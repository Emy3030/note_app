require('dotenv').config();

module.exports = {
  port: process.env.PORT || 3000,
  db: {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  },
  // Unused until Phase 6 (auth). Declared now so .env.example documents
  // every key the app will eventually need in one place.
  jwtSecret: process.env.JWT_SECRET,
};
