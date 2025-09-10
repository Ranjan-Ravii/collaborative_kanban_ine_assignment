const { sequelize, User, Board, Column, Card } = require("../../models");

// Async IIFE to run migration
(async () => {
  try {
    console.log("Starting database migration...");

    // Sync all models
    await sequelize.sync({ force: true }); // force:true drops tables if they exist

    console.log("Database migration completed successfully!");
    process.exit(0); // Exit after successful migration
  } catch (error) {
    console.error("Migration failed:", error);
    process.exit(1); // Exit with error
  }
})();
