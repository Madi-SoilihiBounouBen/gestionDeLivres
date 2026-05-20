module.exports = {
    HOST: "localhost",
    USER: "root",
    PASSWORD: "marouvatou27BNR**",//pas sécurisé de l'écrire ici
    DB: "gestionlivre",
    dialect: "mysql",
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
    }
    
};