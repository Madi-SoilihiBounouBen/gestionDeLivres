import { useState } from "react";

import styles from "../styles/LivreItem.module.css";

const LivreItem = ({
  id,
  titre,
  auteur,
  annee_publication,
  status,
  onModifierLivre,
  onSupprimerLivre,
}) => {
  const [editionActive, setEditionActive] = useState(false);
  const [message, setMessage] = useState("");
  const [formData, setFormData] = useState({
    titre,
    auteur,
    annee_publication,
    status,
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  };

  const handleModifier = async (event) => {
    event.preventDefault();

    try {
      await onModifierLivre(id, {
        ...formData,
        annee_publication: Number(formData.annee_publication),
      });
      setEditionActive(false);
      setMessage("Livre modifie avec succes.");
    } catch (error) {
      setMessage(error.message || "Impossible de modifier le livre.");
    }
  };

  const handleSupprimer = async () => {
    const confirmation = window.confirm(
      `Supprimer le livre "${titre}" de la liste ?`
    );

    if (!confirmation) {
      return;
    }

    try {
      await onSupprimerLivre(id);
    } catch (error) {
      setMessage(error.message || "Impossible de supprimer le livre.");
    }
  };

  const handleAnnuler = () => {
    setFormData({
      titre,
      auteur,
      annee_publication,
      status,
    });
    setEditionActive(false);
    setMessage("");
  };

  return (
    <li className={styles.card}>
      {editionActive ? (
        <form className={styles.editForm} onSubmit={handleModifier}>
          <input
            className={styles.input}
            type="text"
            name="titre"
            value={formData.titre}
            onChange={handleChange}
            required
          />
          <input
            className={styles.input}
            type="text"
            name="auteur"
            value={formData.auteur}
            onChange={handleChange}
            required
          />
          <input
            className={styles.input}
            type="number"
            name="annee_publication"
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

          <div className={styles.actions}>
            <button className={styles.primaryButton} type="submit">
              Enregistrer
            </button>
            <button
              className={styles.secondaryButton}
              type="button"
              onClick={handleAnnuler}
            >
              Annuler
            </button>
          </div>
        </form>
      ) : (
        <>
          <h3>{titre}</h3>
          <p>Auteur : {auteur}</p>
          <p>Annee : {annee_publication}</p>
          <p>Statut : {status}</p>

          <div className={styles.actions}>
            <button
              className={styles.primaryButton}
              type="button"
              onClick={() => {
                setEditionActive(true);
                setMessage("");
              }}
            >
              Modifier
            </button>
            <button
              className={styles.dangerButton}
              type="button"
              onClick={handleSupprimer}
            >
              Supprimer
            </button>
          </div>
        </>
      )}

      {message ? <p className={styles.message}>{message}</p> : null}
    </li>
  );
};

export default LivreItem;
