require("dotenv").config();

const app = require("./app");
const { sequelize } = require("./models");

const port = process.env.PORT || 3012;

async function startServer() {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: false });
    console.log("Connexion MySQL reussie.");
  } catch (error) {
    console.error("Connexion MySQL impossible :", error.message);
  }

  app.listen(port, () => {
    console.log(`Serveur lance sur le port ${port}`);
  });
}

startServer();
