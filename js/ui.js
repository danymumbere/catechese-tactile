// Module UI : Rendu des vues, navigation et interactions
import { devinettesData } from "./data.js";
import { chargerFavoris, sauvegarderFavoris, chargerScores, sauvegarderScores } from "./storage.js";

let currentDevinetteId = null;
let scores = chargerScores();
let favoris = chargerFavoris();

export function initUI() {
  setupNavigation();
  setupAccueil();
  setupCatalogue();
  setupJeu();
  setupFavoris();
  mettreAJourScores();
}

function setupNavigation() {
  const navButtons = document.querySelectorAll(".app-nav button, #btn-commencer, #btn-tuto-whatsapp");
  navButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      const feature = btn.getAttribute("data-feature");
      changerSection(feature);
    });
  });
}

function changerSection(feature) {
  // Masquer toutes les sections
  document.querySelectorAll(".app-section").forEach(sec => sec.classList.remove("active"));
  document.querySelectorAll(".app-nav button").forEach(btn => btn.classList.remove("active"));

  let targetId = "section-accueil";
  if (feature === "guide-partage-whatsapp") targetId = "section-guide";
  if (feature === "catalogue-devinettes") targetId = "section-catalogue";
  if (feature === "gestion-favoris") targetId = "section-favoris";
  if (feature === "mode-grand-affichage") targetId = "section-jeu";

  const sec = document.getElementById(targetId);
  if (sec) sec.classList.add("active");

  // Activer le bon bouton nav
  const navBtn = document.querySelector(`.app-nav button[data-feature="${feature}"]`);
  if (navBtn) navBtn.classList.add("active");

  if (feature === "catalogue-devinettes") {
    afficherCatalogue(devinettesData);
  } else if (feature === "gestion-favoris") {
    afficherFavoris();
  }
}

function setupAccueil() {
  const btnCopier = document.getElementById("btn-copier-accroche");
  const textarea = document.getElementById("accroche-copier");
  if (btnCopier && textarea) {
    btnCopier.addEventListener("click", () => {
      textarea.select();
      navigator.clipboard.writeText(textarea.value).then(() => {
        const originalText = btnCopier.textContent;
        btnCopier.textContent = "Message copié !";
        setTimeout(() => btnCopier.textContent = originalText, 2000);
      }).catch(() => {
        alert("Impossible de copier automatiquement. Veuillez sélectionner le texte manuellement.");
      });
    });
  }
}

function setupCatalogue() {
  const selectTheme = document.getElementById("select-theme");
  const searchInput = document.getElementById("search-input");

  // Remplir les options de thèmes
  const themes = [...new Set(devinettesData.map(d => d.theme))];
  themes.forEach(theme => {
    const opt = document.createElement("option");
    opt.value = theme;
    opt.textContent = theme;
    selectTheme.appendChild(opt);
  });

  const filtrer = () => {
    const themeVal = selectTheme.value;
    const searchVal = searchInput.value.toLowerCase();

    const resultat = devinettesData.filter(d => {
      const matchTheme = !themeVal || d.theme === themeVal;
      const matchSearch = !searchVal || d.titre.toLowerCase().includes(searchVal) || d.question.toLowerCase().includes(searchVal);
      return matchTheme && matchSearch;
    });

    afficherCatalogue(resultat);
  };

  selectTheme.addEventListener("change", filtrer);
  searchInput.addEventListener("input", filtrer);

  afficherCatalogue(devinettesData);
}

function afficherCatalogue(liste) {
  const container = document.getElementById("container-catalogue");
  if (!container) return;

  container.innerHTML = "";
  if (liste.length === 0) {
    container.innerHTML = `<p style="text-align:center; color: var(--text-muted); padding: 20px;">Aucune devinette trouvée.</p>`;
    return;
  }

  liste.forEach(d => {
    const isFav = favoris.includes(d.id);
    const card = document.createElement("div");
    card.className = "devinette-card";
    card.innerHTML = `
      <div>
        <span style="font-size: 0.85rem; color: var(--primary); font-weight: 700;">${d.theme} • ${d.niveau}</span>
        <h4>${d.titre}</h4>
        <p>${d.question}</p>
      </div>
      <button class="btn icon-btn" style="border:none; background:none; font-size:1.4rem;" aria-label="Favori">${isFav ? "❤️" : "🤍"}</button>
    `;

    card.addEventListener("click", (e) => {
      if (e.target.tagName === "BUTTON") {
        e.stopPropagation();
        toggleFavori(d.id);
        afficherCatalogue(liste);
        return;
      }
      lancerJeu(d.id);
    });

    container.appendChild(card);
  });
}

function toggleFavori(id) {
  if (favoris.includes(id)) {
    favoris = favoris.filter(f => f !== id);
  } else {
    favoris.push(id);
  }
  sauvegarderFavoris(favoris);
}

function lancerJeu(id) {
  currentDevinetteId = id;
  changerSection("mode-grand-affichage");
  chargerDevinetteJeu();
}

function chargerDevinetteJeu() {
  const d = devinettesData.find(item => item.id === currentDevinetteId) || devinettesData[0];
  currentDevinetteId = d.id;

  const containerJeu = document.getElementById("container-jeu");
  const isFav = favoris.includes(d.id);
  const btnFav = document.getElementById("btn-favori-courant");
  if (btnFav) btnFav.textContent = isFav ? "❤️" : "🤍";

  containerJeu.innerHTML = `
    <span style="font-size: 0.9rem; color: var(--primary); font-weight: 700;">${d.theme} • ${d.niveau}</span>
    <h3>${d.titre}</h3>
    <p class="question-text">${d.question}</p>
    <div id="box-indice" class="indice-box"><strong>Indice :</strong> ${d.indice}</div>
    <div id="box-reponse" class="reponse-box"><strong>Réponse :</strong> ${d.reponse}</div>
  `;
}

function setupJeu() {
  const btnRetour = document.getElementById("btn-retour-catalogue");
  if (btnRetour) {
    btnRetour.addEventListener("click", () => changerSection("catalogue-devinettes"));
  }

  const btnIndice = document.getElementById("btn-revele-indice");
  if (btnIndice) {
    btnIndice.addEventListener("click", () => {
      const box = document.getElementById("box-indice");
      if (box) box.classList.toggle("visible");
    });
  }

  const btnReponse = document.getElementById("btn-revele-reponse");
  if (btnReponse) {
    btnReponse.addEventListener("click", () => {
      const box = document.getElementById("box-reponse");
      if (box) box.classList.toggle("visible");
    });
  }

  const btnFavCourant = document.getElementById("btn-favori-courant");
  if (btnFavCourant) {
    btnFavCourant.addEventListener("click", () => {
      toggleFavori(currentDevinetteId);
      const isFav = favoris.includes(currentDevinetteId);
      btnFavCourant.textContent = isFav ? "❤️" : "🤍";
    });
  }

  // Score interactif
  const btnGp = document.getElementById("btn-point-gp");
  const btnJeune = document.getElementById("btn-point-enfant");

  if (btnGp) {
    btnGp.addEventListener("click", () => {
      scores.gp++;
      sauvegarderScores(scores);
      mettreAJourScores();
    });
  }

  if (btnJeune) {
    btnJeune.addEventListener("click", () => {
      scores.jeune++;
      sauvegarderScores(scores);
      mettreAJourScores();
    });
  }
}

function mettreAJourScores() {
  const scoreGp = document.getElementById("score-gp");
  const scoreJeune = document.getElementById("score-jeune");
  if (scoreGp) scoreGp.textContent = scores.gp;
  if (scoreJeune) scoreJeune.textContent = scores.jeune;
}

function setupFavoris() {
  // Géré dans afficherFavoris
}

function afficherFavoris() {
  const container = document.getElementById("container-favoris");
  if (!container) return;

  container.innerHTML = "";
  const listeFavs = devinettesData.filter(d => favoris.includes(d.id));

  if (listeFavs.length === 0) {
    container.innerHTML = `<p style="text-align:center; color: var(--text-muted); padding: 20px;">Aucun favori enregistré pour le moment. Cliquez sur le cœur d’une devinette pour l’ajouter ici !</p>`;
    return;
  }

  listeFavs.forEach(d => {
    const card = document.createElement("div");
    card.className = "devinette-card";
    card.innerHTML = `
      <div>
        <span style="font-size: 0.85rem; color: var(--primary); font-weight: 700;">${d.theme} • ${d.niveau}</span>
        <h4>${d.titre}</h4>
        <p>${d.question}</p>
      </div>
      <button class="btn icon-btn" style="border:none; background:none; font-size:1.4rem;" aria-label="Supprimer favori">❤️</button>
    `;

    card.addEventListener("click", (e) => {
      if (e.target.tagName === "BUTTON") {
        e.stopPropagation();
        toggleFavori(d.id);
        afficherFavoris();
        return;
      }
      lancerJeu(d.id);
    });

    container.appendChild(card);
  });
}
