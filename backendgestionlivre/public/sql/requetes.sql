-- Requête SQL pour créer la base de données et la table des livres
CREATE DATABASE IF NOT EXISTS gestionlivre;
USE gestionlivre;

-- Création de la table livre
CREATE TABLE IF NOT EXISTS livre (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titre VARCHAR(255) NOT NULL,
    auteur VARCHAR(255) NOT NULL,
    annee_publication INT NOT NULL
);

-- J'ajoute une colonne en plus pour status de publication
ALTER TABLE livre ADD COLUMN status VARCHAR(50) NOT NULL DEFAULT 'disponible';