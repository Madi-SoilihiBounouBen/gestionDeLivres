// Je centralise ici la connexion Sequelize et les modeles de l'application.

const Sequelize = require("sequelize");
const sequelize = require("../databases");

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

// J'importe le modele Livre et je l'ajoute a l'objet db pour l'utiliser dans les controleurs.
db.livres = require("./Livre")(sequelize, Sequelize);

module.exports = db;
