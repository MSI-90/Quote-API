const { APP_PORT } = require("./src/config/config");
const app = require("./src/app");
const syncDatabase = require("./src/config/databaseInit");

const startServer = async () => {
  try {
    await syncDatabase();

    app.listen(
      typeof APP_PORT === "string" ? parseInt(APP_PORT) : APP_PORT,
      () => {
        console.log(`Quotes API server is listening on port ${APP_PORT}`);
      }
    );
  } catch (err) {
    console.error("Unable to sync database:", err);
    process.exit(1);
  }
};

startServer();
