// Le fichier app.js est l'application principale Express.js

const cors = require("cors");
const express = require("express");

// J'importe la route d'accueil qui gère l'affichage de la page principale
const accueilRoute = require("./routes/accueilRoute");
const livreRoute = require("./routes/livreRoute");

// J'importe la configuration de la base de donnees et les modeles Sequelize
const db = require("./models");

// J'initialise mon application Express
const app = express();

// Je definis le dossier ou se trouvent les vues
app.set("views", "./views");

// Je definis le moteur de template utilise pour rendre les vues
app.set("view engine", "ejs");

// J'autorise le front-end a communiquer avec le back-end depuis son serveur Vite.
const allowedOrigins = new Set([
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:5174",
  "http://127.0.0.1:5174",
  "http://localhost:4173",
  "http://127.0.0.1:4173",
]);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.has(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error("Origine non autorisee par CORS."));
    },
  })
);

// Je rends possible la lecture des donnees JSON envoyees dans les requetes
app.use(express.json());

// Je rends aussi possible la lecture des donnees de formulaire envoyees en POST
app.use(express.urlencoded({ extended: false }));

// Je definis le dossier de fichiers statiques
app.use(express.static("public"));

// Je synchronise la base de donnees avec Sequelize. Les tables sont creees si elles n'existent pas encore.
db.sequelize
  .sync({ force: false })
  .then(() => {
    console.log("Synch db");
  })
  .catch((err) => {
    console.error("Failed to sync db", err.message);
  });

// J'utilise le routeur d'accueil pour gerer la route principale "/"
app.use("/", accueilRoute);

// J'utilise le routeur des livres pour gerer les routes de l'API RESTful
app.use("/", livreRoute);

// J'exporte l'application pour pouvoir la demarrer dans un fichier separe
module.exports = app;
