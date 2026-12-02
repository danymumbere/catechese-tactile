// Fichier principal d'initialisation de l'application Catéchèse Tactile
import { initUI } from "./ui.js";

document.addEventListener("DOMContentLoaded", () => {
  // Branchement explicite des boutons de navigation obligatoires
  const navAccueil = document.getElementById("nav-accueil");
  const navGuide = document.getElementById("nav-guide");
  const navCatalogue = document.getElementById("nav-catalogue");
  const navFavoris = document.getElementById("nav-favoris");

  initUI();
});
