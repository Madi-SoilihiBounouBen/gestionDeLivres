// J'importe la configuration de la base de donnees et les modeles Sequelize.
const db = require("../models");

// J'importe le modele Livre pour pouvoir effectuer des operations sur la table "livres" de la base de donnees.
const Livre = db.livres;

// Cette methode permet d'ajouter un nouveau livre dans la base de donnees.
exports.create = (req, res) => {
  const titreLivre = req.body.titre;
  const auteurLivre = req.body.auteur;
  const anneePublicationLivre = req.body.annee_publication;
  const statusLivre = req.body.status;

  if (!titreLivre || !auteurLivre || !anneePublicationLivre) {
    res.status(400).send({
      message: "Veuillez completer tous les champs obligatoires du livre.",
    });
    return;
  }

  const livre = {
    titre: titreLivre,
    auteur: auteurLivre,
    annee_publication: anneePublicationLivre,
    status: statusLivre || "disponible",
  };

  Livre.create(livre)
    .then((data) => {
      res.status(201).send(data);
    })
    .catch((err) => {
      res.status(500).send({
        message:
          err.message ||
          "Une erreur s'est produite lors de la creation du livre.",
      });
    });
};

// Cette methode permet de recuperer tous les livres.
exports.findAll = (req, res) => {
  Livre.findAll({
    order: [["id", "ASC"]],
  })
    .then((data) => {
      res.send(data);
    })
    .catch((err) => {
      res.status(500).send({
        message:
          err.message ||
          "Une erreur s'est produite lors de la recuperation des livres.",
      });
    });
};

// Cette methode permet de recuperer un livre grace a son identifiant.
exports.findOne = (req, res) => {
  const idLivre = req.params.id;

  Livre.findByPk(idLivre)
    .then((data) => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Le livre avec l'id ${idLivre} n'existe pas.`,
        });
      }
    })
    .catch(() => {
      res.status(500).send({
        message: `Erreur lors de la recherche du livre avec l'id ${idLivre}.`,
      });
    });
};

// Cette methode permet de mettre a jour un livre.
exports.update = (req, res) => {
  const idLivre = req.params.id;

  Livre.update(req.body, {
    where: { id: idLivre },
  })
    .then(([num]) => {
      if (num == 1) {
        res.send({
          message: "Le livre a ete mis a jour avec succes.",
        });
      } else {
        res.send({
          message: `Impossible de mettre a jour le livre avec l'id ${idLivre}.`,
        });
      }
    })
    .catch((err) => {
      res.status(500).send({
        message:
          `Erreur lors de la mise a jour du livre avec l'id ${idLivre}. ` +
          err.message,
      });
    });
};

// Cette methode permet de supprimer un livre.
exports.delete = (req, res) => {
  const idLivre = req.params.id;

  Livre.destroy({
    where: { id: idLivre },
  })
    .then((num) => {
      if (num == 1) {
        res.send({
          message: "Le livre a ete supprime avec succes.",
        });
      } else {
        res.send({
          message: `Impossible de supprimer le livre avec l'id ${idLivre}.`,
        });
      }
    })
    .catch((err) => {
      res.status(500).send({
        message:
          `Erreur lors de la suppression du livre avec l'id ${idLivre}. ` +
          err.message,
      });
    });
};

// Cette methode permet de supprimer tous les livres.
exports.deleteAll = (req, res) => {
  Livre.destroy({
    where: {},
    truncate: false,
  })
    .then((nums) => {
      res.send({
        message: `${nums} livres ont ete supprimes avec succes.`,
      });
    })
    .catch((err) => {
      res.status(500).send({
        message:
          err.message ||
          "Une erreur s'est produite lors de la suppression des livres.",
      });
    });
};

// Cette methode permet de verifier si l'API et la base de donnees sont operationnelles.
exports.status = async (req, res) => {
  let database = "disconnected";

  try {
    await db.sequelize.authenticate();
    database = "connected";
  } catch (error) {
    database = "disconnected";
  }

  res.send({
    message: "API RESTful operationnelle",
    database,
  });
};
