// Le fichier livreRoute.js a pour mission de tracer les routes pour gerer les livres.

const express = require("express");
const livreController = require("../controllers/livreController");

const router = express.Router();

// Route API pour verifier le statut de l'application et de la base de donnees.
router.get("/api/status", livreController.status);

// Route API pour recuperer tous les livres.
router.get("/api/livres", livreController.findAll);

// Route API pour recuperer un livre particulier grace a son id.
router.get("/api/livres/:id", livreController.findOne);

// Route API pour enregistrer un nouveau livre.
router.post("/api/livres", livreController.create);

// Route API pour mettre a jour un livre grace a son id.
router.put("/api/livres/:id", livreController.update);

// Route API pour supprimer un livre grace a son id.
router.delete("/api/livres/:id", livreController.delete);

// Route API pour supprimer tous les livres.
router.delete("/api/livres", livreController.deleteAll);

module.exports = router;
