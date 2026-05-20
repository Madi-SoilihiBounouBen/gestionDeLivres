const Sequelize = require('sequelize');

const sequelize = new Sequelize('gestionlivre', 'root', 'marouvatou27BNR**', {
    host: 'localhost',
    dialect: 'mysql',
    logging: false
});


module.exports = sequelize;
