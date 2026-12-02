// Module de données : 30 devinettes bibliques réelles classées par thèmes et niveaux
export const devinettesData = [
  {
    id: 1,
    theme: "Ancien Testament",
    niveau: "Facile",
    titre: "L’Arche de Noé",
    question: "Jeune ou vieux, quel personnage a construit un immense bateau pour sauver les animaux du déluge ?",
    indice: "Il a emmené tous les animaux par couples.",
    reponse: "Noé"
  },
  {
    id: 2,
    theme: "Ancien Testament",
    niveau: "Facile",
    titre: "David et Goliath",
    question: "Avec quelle simple arme le jeune berger David a-t-il vaincu le géant Goliath ?",
    indice: "Une arme de jet avec une pierre polie.",
    reponse: "Une fronde"
  },
  {
    id: 3,
    theme: "Nouveau Testament",
    niveau: "Facile",
    titre: "La Nativité",
    question: "Dans quel animal de la ferme le petit Jésus a-t-il été couché après sa naissance à Bethléem ?",
    indice: "Il y mange le foin.",
    reponse: "Une mangeoire (crèche)"
  },
  {
    id: 4,
    theme: "Ancien Testament",
    niveau: "Moyen",
    titre: "Moïse et la Mer Rouge",
    question: "Quel prophète a tendu son bâton pour fendre les eaux de la mer Rouge ?",
    indice: "Il a guidé le peuple hébreu hors d’Égypte.",
    reponse: "Moïse"
  },
  {
    id: 5,
    theme: "Nouveau Testament",
    niveau: "Facile",
    titre: "Les miracles de Jésus",
    question: "Sur quel lac Jésus a-t-il marché en plein milieu de la nuit pour rejoindre ses disciples ?",
    indice: "C’est aussi une mer de Galilée.",
    reponse: "Le lac de Tibériade (ou mer de Galilée)"
  },
  {
    id: 6,
    theme: "Ancien Testament",
    niveau: "Moyen",
    titre: "Daniel dans la fosse aux lions",
    question: "Quel prophète a passé toute une nuit dans une fosse remplie de fauamx féroces sans être blessé ?",
    indice: "Dieu a envoyé un ange pour fermer la gueule des lions.",
    reponse: "Daniel"
  },
  {
    id: 7,
    theme: "Ancien Testament",
    niveau: "Facile",
    titre: "Jonas et le grand poisson",
    question: "Quel prophète a été avalé par un grand poisson après avoir fui sa mission ?",
    indice: "Il est resté trois jours dans le ventre du monstre.",
    reponse: "Jonas"
  },
  {
    id: 8,
    theme: "Ancien Testament",
    niveau: "Difficile",
    titre: "Samson et sa force",
    question: "Quel héros biblique tirait sa force extraordinaire de ses longs cheveux non coupés ?",
    indice: "Dalila l’a trahi en le rasant pendant son sommeil.",
    reponse: "Samson"
  },
  {
    id: 9,
    theme: "Nouveau Testament",
    niveau: "Facile",
    titre: "Le baptême de Jésus",
    question: "Qui a baptisé Jésus dans les eaux du fleuve Jourdain ?",
    indice: "Il portait des vêtements en poils de chameau.",
    reponse: "Jean-Baptiste"
  },
  {
    id: 10,
    theme: "Ancien Testament",
    niveau: "Moyen",
    titre: "La tour de Babel",
    question: "Quel projet orgueilleux des hommes a été interrompu par la confusion des langues ?",
    indice: "Une construction très haute qui devait toucher le ciel.",
    reponse: "La tour de Babel"
  },
  {
    id: 11,
    theme: "Nouveau Testament",
    niveau: "Moyen",
    titre: "Les paraboles",
    question: "Dans la parabole du fils prodigue, qu’organise le père pour le retour de son fils ? ",
    indice: "Un grand repas festif.",
    reponse: "Le banquet avec le veau gras"
  },
  {
    id: 12,
    theme: "Ancien Testament",
    niveau: "Difficile",
    titre: "Joseph en Égypte",
    question: "De quelle couleur était le fameux manteau offert par Jacob à son fils Joseph ?",
    indice: "Il avait toutes les couleurs de l’arc-en-ciel.",
    reponse: "Manteau multicolore"
  },
  {
    id: 13,
    theme: "Nouveau Testament",
    niveau: "Facile",
    titre: "Les disciples",
    question: "Quel métier exerçaient Pierre et André avant de suivre Jésus ?",
    indice: "Ils jetaient les filets dans la mer.",
    reponse: "Pêcheurs"
  },
  {
    id: 14,
    theme: "Ancien Testament",
    niveau: "Moyen",
    titre: "La muraille de Jéricho",
    question: "Combien de fois les Hébreux ont-ils fait le tour de Jéricho avant que les murs ne s’écroulent ?",
    indice: "Le chiffre 7 est très important ici.",
    reponse: "Sept fois le septième jour"
  },
  {
    id: 15,
    theme: "Nouveau Testament",
    niveau: "Moyen",
    titre: "Zachée",
    question: "Dans quel type d’arbre le petit Zachée est-il monté pour voir passer Jésus ?",
    indice: "Un arbre fruitier dont le nom commence par un sy.",
    reponse: "Un sycomore"
  },
  {
    id: 16,
    theme: "Ancien Testament",
    niveau: "Facile",
    titre: "Adam et Ève",
    question: "Quel fruit le serpent a-t-il incité Ève à manger dans le jardin d’Éden ?",
    indice: "C’est le fruit défendu par excellence.",
    reponse: "Le fruit défendu (souvent représenté comme une pomme)"
  },
  {
    id: 17,
    theme: "Nouveau Testament",
    niveau: "Difficile",
    titre: "L’Apocalypse",
    question: "Sur quelle île grecque l’apôtre Jean a-t-il reçu les visions du livre de l’Apocalypse ?",
    indice: "Une île de la mer Égée commençant par P.",
    reponse: "L’île de Patmos"
  },
  {
    id: 18,
    theme: "Ancien Testament",
    niveau: "Moyen",
    titre: "Abraham",
    question: "À quel âge Abraham a-t-il quitté son pays natal sur l’appel de Dieu ?",
    indice: "C’est un âge très avancé (plus de 70 ans).",
    reponse: "75 ans"
  },
  {
    id: 19,
    theme: "Nouveau Testament",
    niveau: "Facile",
    titre: "Les rois mages",
    question: "Quel astre dans le ciel a guidé les mages jusqu’au lieu de la naissance de Jésus ?",
    indice: "Elle brille fort la nuit.",
    reponse: "L’étoile de Bethléem"
  },
  {
    id: 20,
    theme: "Ancien Testament",
    niveau: "Difficile",
    titre: "Salomon",
    question: "Quel roi d’Israël était reconnu universellement pour sa grande sagesse ?",
    indice: "Il a fait construire le premier grand Temple de Jérusalem.",
    reponse: "Salomon"
  },
  {
    id: 21,
    theme: "Nouveau Testament",
    niveau: "Moyen",
    titre: "Le bon Samaritain",
    question: "Dans la parabole, qui a refusé d’aider le blessé au bord de la route avant le Samaritain ?",
    indice: "Des religieux de l’époque (prêtre et lévite).",
    reponse: "Le prêtre et le lévite"
  },
  {
    id: 22,
    theme: "Ancien Testament",
    niveau: "Facile",
    titre: "La création",
    question: "En combien de jours Dieu a-t-il créé le ciel, la terre et tout ce qu’ils contiennent ?",
    indice: "Il s’est reposé le dernier.",
    reponse: "Six jours (et repos le 7ème)"
  },
  {
    id: 23,
    theme: "Nouveau Testament",
    niveau: "Moyen",
    titre: "Pentecôte",
    question: "Sous quelle forme le Saint-Esprit est-il descendu sur les apôtres le jour de la Pentecôte ?",
    indice: "Des petites flammes lumineuses.",
    reponse: "Des langues de feu"
  },
  {
    id: 24,
    theme: "Ancien Testament",
    niveau: "Difficile",
    titre: "Élie",
    question: "Par quel moyen extraordinaire le prophète Élie a-t-il quitté la terre ?",
    indice: "Un engin flamboyant venu du ciel.",
    reponse: "Un char de feu et des chevaux de feu"
  },
  {
    id: 25,
    theme: "Nouveau Testament",
    niveau: "Facile",
    titre: "Les noces de Cana",
    question: "Quel a été le tout premier miracle de Jésus lors d’un mariage ?",
    indice: "Transformer l’eau en...",
    reponse: "Du vin"
  },
  {
    id: 26,
    theme: "Ancien Testament",
    niveau: "Moyen",
    titre: "Ruth",
    question: "Quelle jeune femme étrangère est restée fidèle à sa belle-mère Naomi en disant « Ton peuple sera mon peuple » ?",
    indice: "Elle glanait des épis de blé dans les champs de Booz.",
    reponse: "Ruth"
  },
  {
    id: 27,
    theme: "Nouveau Testament",
    niveau: "Difficile",
    titre: "Paul de Tarse",
    question: "Sur quelle route célèbre l’apôtre Paul a-t-il eu une vision fulgurante de Jésus ressuscité ?",
    indice: "La route menant à une grande ville syrienne.",
    reponse: "La route de Damas"
  },
  {
    id: 28,
    theme: "Ancien Testament",
    niveau: "Facile",
    titre: "Les 10 commandements",
    question: "Sur quoi Dieu a-t-il écrit les dix commandements donnés à Moïse sur le mont Sinaï ?",
    indice: "Des plaques minérales très dures.",
    reponse: "Des tables de pierre"
  },
  {
    id: 29,
    theme: "Nouveau Testament",
    niveau: "Moyen",
    titre: "La multiplication des pains",
    question: "Avec combien de pains et de poissons Jésus a-t-il nourri une foule de 5 000 personnes ?",
    indice: "Le repas d’un petit garçon.",
    reponse: "Cinq pains et deux poissons"
  },
  {
    id: 30,
    theme: "Ancien Testament",
    niveau: "Difficile",
    titre: "Job",
    question: "Quel homme intègre a perdu tous ses biens et sa santé mais est resté fidèle à Dieu malgré ses épreuves ?",
    indice: "Il est le symbole de la patience dans l’adversité.",
    reponse: "Job"
  }
];
