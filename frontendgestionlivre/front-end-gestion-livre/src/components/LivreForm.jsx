import { useState } from "react";

import styles from "../styles/LivreForm.module.css";

const LivreForm = ({ onAjouterLivre }) => {
  const [formData, setFormData] = useState({
    titre: "",
    auteur: "",
    annee_publication: "",
    status: "disponible",
  });
  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      await onAjouterLivre({
        ...formData,
        annee_publication: Number(formData.annee_publication),
      });

      setFormData({
        titre: "",
        auteur: "",
        annee_publication: "",
        status: "disponible",
      });
      setMessage("Livre ajoute avec succes.");
    } catch (error) {
      setMessage(error.message || "Impossible d'ajouter le livre.");
    }
  };

  return (
    <section className={styles.formSection}>
      <h2>Ajouter un livre</h2>

      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          className={styles.input}
          type="text"
          name="titre"
          placeholder="Titre du livre"
          value={formData.titre}
          onChange={handleChange}
          required
        />

        <input
          className={styles.input}
          type="text"
          name="auteur"
          placeholder="Nom de l'auteur"
          value={formData.auteur}
          onChange={handleChange}
          required
        />

        <input
          className={styles.input}
          type="number"
          name="annee_publication"
          placeholder="Annee de publication"
          value={formData.annee_publication}
          onChange={handleChange}
          required
        />

        <select
          className={styles.select}
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="disponible">Disponible</option>
          <option value="emprunte">Emprunte</option>
        </select>

        <button className={styles.button} type="submit">
          Ajouter le livre
        </button>
      </form>

      {message ? <p className={styles.message}>{message}</p> : null}
    </section>
  );
};

export default LivreForm;
