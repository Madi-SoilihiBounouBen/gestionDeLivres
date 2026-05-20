// Le fichier myserver.js a pour mission de créer le serveur de l'aplication 

// J'importe le package HTTP
const http = require("http");

// J'importe l'application app.js
const app = require("./app");

// Je crée un serveur
const serveur = http.createServer(app);

const numeroPort = 3012; // Je définis le numéro de port sur lequel le serveur va écouter les requêtes entrantes. Le choix du port 3012 est arbitraire, mais il doit être supérieur à 1024 pour éviter les conflits avec les ports réservés.

// Je démarre le serveur et je lui dis d'écouter sur le port défini précédemment. Lorsque le serveur est prêt à recevoir des requêtes, il exécute la fonction de rappel qui affiche un message dans la console indiquant que le serveur est à l'écoute sur le port spécifié.
serveur.listen(numeroPort, () => {
    console.log(`Le serveur est à l'écoute sur le port ${numeroPort}`); // Le ${numeroPort} est une interpolation de chaîne qui affiche le numéro de port sur lequel le serveur écoute.
});