import { useState } from "react";

import LivreItem from "./LivreItem";
import styles from "../styles/LivreList.module.css";

const LivreList = ({ livres, onModifierLivre, onSupprimerLivre }) => {
  const [recherche, setRecherche] = useState("");

  const rechercheNormalisee = recherche.trim().toLowerCase();
  const livresFiltres = !rechercheNormalisee
    ? livres
    : livres.filter(({ titre, auteur, annee_publication, status }) =>
        [titre, auteur, String(annee_publication), status]
          .join(" ")
          .toLowerCase()
          .includes(rechercheNormalisee)
      );

  return (
    <section className={styles.listSection}>
      <div className={styles.header}>
        <div>
          <h2>Liste des livres</h2>
          <p className={styles.caption}>
            Recherche par titre, auteur, annee ou statut.
          </p>
        </div>

        <input
          className={styles.searchInput}
          type="search"
          placeholder="Rechercher un livre..."
          value={recherche}
          onChange={(event) => setRecherche(event.target.value)}
        />
      </div>

      {livres.length === 0 ? (
        <p className={styles.emptyState}>Aucun livre enregistre pour le moment.</p>
      ) : livresFiltres.length === 0 ? (
        <p className={styles.emptyState}>Aucun livre ne correspond a ta recherche.</p>
      ) : (
        <ul className={styles.list}>
          {livresFiltres.map(({ id, titre, auteur, annee_publication, status }) => (
            <LivreItem
              key={id}
              id={id}
              titre={titre}
              auteur={auteur}
              annee_publication={annee_publication}
              status={status}
              onModifierLivre={onModifierLivre}
              onSupprimerLivre={onSupprimerLivre}
            />
          ))}
        </ul>
      )}
    </section>
  );
};

export default LivreList;
