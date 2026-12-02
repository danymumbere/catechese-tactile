// Module de persistance locale via localStorage (protégé par try/catch)
const FAVORIS_KEY = "catechese_tactile_favoris";
const SCORES_KEY = "catechese_tactile_scores";

export function chargerFavoris() {
  try {
    const data = localStorage.getItem(FAVORIS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error("Erreur lecture favoris:", e);
    return [];
  }
}

export function sauvegarderFavoris(favoris) {
  try {
    localStorage.setItem(FAVORIS_KEY, JSON.stringify(favoris));
  } catch (e) {
    console.error("Erreur écriture favoris:", e);
  }
}

export function chargerScores() {
  try {
    const data = localStorage.getItem(SCORES_KEY);
    return data ? JSON.parse(data) : { gp: 0, jeune: 0 };
  } catch (e) {
    console.error("Erreur lecture scores:", e);
    return { gp: 0, jeune: 0 };
  }
}

export function sauvegarderScores(scores) {
  try {
    localStorage.setItem(SCORES_KEY, JSON.stringify(scores));
  } catch (e) {
    console.error("Erreur écriture scores:", e);
  }
}
