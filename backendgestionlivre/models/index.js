const sequelize = require("../config/database");
const createLivreModel = require("./Livre");

const Livre = createLivreModel(sequelize);

module.exports = {
  sequelize,
  Livre,
};
