import { useEffect, useState } from "react";

import Banner from "./components/Banner";
import Footer from "./components/Footer";
import LivreForm from "./components/LivreForm";
import LivreList from "./components/LivreList";
import StatusMessage from "./components/StatusMessage";
import {
  ajouterLivre,
  modifierLivre,
  recupererLivres,
  recupererStatus,
  supprimerLivre,
} from "./services/livres";
import styles from "./styles/Banner.module.css";

function App() {
  const titre = "Gestion des livres";
  const [status, setStatus] = useState("Chargement...");
  const [livres, setLivres] = useState([]);

  useEffect(() => {
    chargerApplication();
  }, []);

  const rafraichirLivres = async () => {
    const livresData = await recupererLivres();
    setLivres(livresData);
  };

  const chargerApplication = async () => {
    try {
      const [statusData, livresData] = await Promise.all([
        recupererStatus(),
        recupererLivres(),
      ]);

      setStatus(`${statusData.message} - Base de donnees ${statusData.database}`);
      setLivres(livresData);
    } catch (error) {
      setStatus("Back-end indisponible");
    }
  };

  const handleAjouterLivre = async (nouveauLivre) => {
    await ajouterLivre(nouveauLivre);
    await rafraichirLivres();
  };

  const handleModifierLivre = async (id, livreMisAJour) => {
    await modifierLivre(id, livreMisAJour);
    await rafraichirLivres();
  };

  const handleSupprimerLivre = async (id) => {
    await supprimerLivre(id);
    await rafraichirLivres();
  };

  return (
    <>
      <Banner>
        <h1 className={styles.title}>{titre}</h1>
        <p className={styles.subtitle}>
          Organise ta bibliotheque et ajoute tes livres facilement.
        </p>
      </Banner>

      <StatusMessage message={status} />

      <LivreForm onAjouterLivre={handleAjouterLivre} />

      <LivreList
        livres={livres}
        onModifierLivre={handleModifierLivre}
        onSupprimerLivre={handleSupprimerLivre}
      />

      <Footer />
    </>
  );
}

export default App;
