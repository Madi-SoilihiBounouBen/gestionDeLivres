const express = require("express");
const { sequelize, Livre } = require("../models");

const router = express.Router();

router.get("/status", async (req, res) => {
  let database = "disconnected";

  try {
    await sequelize.authenticate();
    database = "connected";
  } catch (error) {
    database = "disconnected";
  }

  res.json({
    message: "API RESTful operationnelle",
    database,
  });
});

router.get("/livres", async (req, res) => {
  try {
    const livres = await Livre.findAll({
      order: [["id", "ASC"]],
    });

    res.json(livres);
  } catch (error) {
    res.status(500).json({
      message: "Impossible de recuperer les livres",
      error: error.message,
    });
  }
});

router.post("/livres", async (req, res) => {
  try {
    const { titre, auteur, annee_publication, status } = req.body;

    const livre = await Livre.create({
      titre,
      auteur,
      annee_publication,
      status: status || "disponible",
    });

    res.status(201).json(livre);
  } catch (error) {
    res.status(400).json({
      message: "Impossible d'ajouter le livre",
      error: error.message,
    });
  }
});

module.exports = router;
