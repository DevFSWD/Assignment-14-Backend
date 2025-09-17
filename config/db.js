const mongoose = require('mongoose');

async function db() {
  try {
    await mongoose.connect(
      "mongodb+srv://devarajmanjulam1997_db_user:DevatEntri22025@assignment-14-be.9fp7fcs.mongodb.net/?retryWrites=true&w=majority&appName=Assignment-14-BE",
      {
        ssl: true,
        tlsAllowInvalidCertificates: false,
      }
    );

    console.log("✅ Database connection established");
  } catch {
    console.log("❌ Failed to connect to Database");
  }
}

module.exports = db;