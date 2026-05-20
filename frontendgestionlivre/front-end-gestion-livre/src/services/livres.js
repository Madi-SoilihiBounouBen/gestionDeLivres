import axios from "axios";

const DEFAULT_API_URL = "http://localhost:3012/api";
const API_URL = (import.meta.env.VITE_API_URL || DEFAULT_API_URL).replace(/\/$/, "");

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

function lireErreur(error, defaultMessage) {
  return error.response?.data?.message || defaultMessage;
}

export async function recupererStatus() {
  try {
    const { data } = await api.get("/status");
    return data;
  } catch (error) {
    throw new Error("Impossible de recuperer le statut de l'API.");
  }
}

export async function recupererLivres() {
  try {
    const { data } = await api.get("/livres");
    return data;
  } catch (error) {
    throw new Error("Impossible de recuperer les livres.");
  }
}

export async function ajouterLivre(livre) {
  try {
    const { data } = await api.post("/livres", livre);
    return data;
  } catch (error) {
    throw new Error(lireErreur(error, "Impossible d'ajouter le livre."));
  }
}

export async function modifierLivre(id, livre) {
  try {
    const { data } = await api.put(`/livres/${id}`, livre);
    return data;
  } catch (error) {
    throw new Error(lireErreur(error, "Impossible de modifier le livre."));
  }
}

export async function supprimerLivre(id) {
  try {
    const { data } = await api.delete(`/livres/${id}`);
    return data;
  } catch (error) {
    throw new Error(lireErreur(error, "Impossible de supprimer le livre."));
  }
}
