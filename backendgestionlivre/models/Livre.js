const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Livre = sequelize.define(
    "Livre",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      titre: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      auteur: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      annee_publication: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      status: {
        type: DataTypes.STRING(50),
        allowNull: false,
        defaultValue: "disponible",
      },
    },
    {
      tableName: "livre",
      timestamps: false,
    }
  );

  return Livre;
};
