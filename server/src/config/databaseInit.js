const sequelize = require("./database");

const syncDatabase = async () => {
  try {
    await sequelize.sync();
    console.log("DB sync");

    await sequelize.query(
      `SELECT setval('"Quotes_id_seq"', (SELECT MAX(id) FROM "Quotes"));`
    );
    await sequelize.query(
      `SELECT setval('"Categories_id_seq"', (SELECT MAX(id) FROM "Categories"));`
    );

    console.log("Quotes and Categories Id sequences reset");
  } catch (err) {
    throw err;
  }
};

module.exports = syncDatabase;
