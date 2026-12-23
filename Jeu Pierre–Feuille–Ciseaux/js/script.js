"use strict";

/* Constantes du jeu */
const SCORE_OBJECTIF = 5;
const CHOIX_POSSIBLES = ["pierre", "feuille", "ciseaux"];
const CHOIX_LABELS = {
    pierre: "Pierre ",
    feuille: "Feuille ",
    ciseaux: "Ciseaux "
};

/* État de la partie */
let scoreJoueur = 0;
let scoreOrdinateur = 0;
let numeroManche = 0;
let partieTerminee = false;
const historiqueManches = [];

/* Sélection des éléments du DOM */
const boutonsChoix = document.querySelectorAll(".btn-choix");
const boutonReinitialiser = document.getElementById("btn-reinitialiser");
const scoreJoueurEl = document.getElementById("score-joueur");
const scoreOrdinateurEl = document.getElementById("score-ordinateur");
const choixJoueurEl = document.getElementById("choix-joueur");
const choixOrdinateurEl = document.getElementById("choix-ordinateur");
const messageResultatEl = document.getElementById("message-resultat");
const messageFinEl = document.getElementById("message-fin");
const listeHistoriqueEl = document.getElementById("liste-historique");

/* Choix aléatoire de l'ordinateur */
function obtenirChoixOrdinateur() {
    const indexAleatoire = Math.floor(Math.random() * CHOIX_POSSIBLES.length);
    return CHOIX_POSSIBLES[indexAleatoire];
}

/* Détermine le gagnant : "victoire", "defaite" ou "egalite" */
function determinerResultat(choixJoueur, choixOrdinateur) {
    if (choixJoueur === choixOrdinateur) {
        return "egalite";
    }

    const joueurGagne =
        (choixJoueur === "pierre" && choixOrdinateur === "ciseaux") ||
        (choixJoueur === "feuille" && choixOrdinateur === "pierre") ||
        (choixJoueur === "ciseaux" && choixOrdinateur === "feuille");

    return joueurGagne ? "victoire" : "defaite";
}

/* Met à jour l'affichage des scores et du message de manche */
function mettreAJourAffichage(choixJoueur, choixOrdinateur, resultat) {
    scoreJoueurEl.textContent = String(scoreJoueur);
    scoreOrdinateurEl.textContent = String(scoreOrdinateur);
    choixJoueurEl.textContent = CHOIX_LABELS[choixJoueur];
    choixOrdinateurEl.textContent = CHOIX_LABELS[choixOrdinateur];

    messageResultatEl.classList.remove(
        "message-neutre",
        "message-victoire",
        "message-defaite",
        "message-egalite"
    );

    if (resultat === "victoire") {
        messageResultatEl.textContent = "Vous avez gagné cette manche !";
        messageResultatEl.classList.add("message-victoire");
    } else if (resultat === "defaite") {
        messageResultatEl.textContent = "L'ordinateur a gagné cette manche.";
        messageResultatEl.classList.add("message-defaite");
    } else {
        messageResultatEl.textContent = "Égalité sur cette manche.";
        messageResultatEl.classList.add("message-egalite");
    }
}

/* Ajoute une manche dans l'historique (tableau + DOM) */
function ajouterHistorique(choixJoueur, choixOrdinateur, resultat) {
    numeroManche++;

    const texteResultat =
        resultat === "victoire"
            ? "Gagné"
            : resultat === "defaite"
              ? "Perdu"
              : "Égalité";

    const entree = {
        manche: numeroManche,
        joueur: CHOIX_LABELS[choixJoueur],
        ordinateur: CHOIX_LABELS[choixOrdinateur],
        resultat: resultat,
        texteResultat: texteResultat
    };

    historiqueManches.push(entree);

    const li = document.createElement("li");
    li.classList.add(resultat);
    li.textContent = `Manche ${entree.manche} : Vous (${entree.joueur}) vs Ordinateur (${entree.ordinateur}) — ${entree.texteResultat}`;
    listeHistoriqueEl.prepend(li);
}

/* Vérifie si un joueur a atteint 5 points */
function verifierFinPartie() {
    if (scoreJoueur >= SCORE_OBJECTIF) {
        partieTerminee = true;
        messageFinEl.textContent = `Bravo ! Vous remportez la partie (${scoreJoueur} à ${scoreOrdinateur}).`;
        activerBoutonsChoix(false);
    } else if (scoreOrdinateur >= SCORE_OBJECTIF) {
        partieTerminee = true;
        messageFinEl.textContent = `Partie terminée : l'ordinateur gagne (${scoreOrdinateur} à ${scoreJoueur}).`;
        activerBoutonsChoix(false);
    }
}

/* Active ou désactive les boutons Pierre / Feuille / Ciseaux */
function activerBoutonsChoix(actif) {
    for (const bouton of boutonsChoix) {
        bouton.disabled = !actif;
    }
}

/* Joue une manche complète */
function jouerManche(choixJoueur) {
    if (partieTerminee) {
        return;
    }

    const choixOrdinateur = obtenirChoixOrdinateur();
    const resultat = determinerResultat(choixJoueur, choixOrdinateur);

    if (resultat === "victoire") {
        scoreJoueur++;
    } else if (resultat === "defaite") {
        scoreOrdinateur++;
    }

    mettreAJourAffichage(choixJoueur, choixOrdinateur, resultat);
    ajouterHistorique(choixJoueur, choixOrdinateur, resultat);
    verifierFinPartie();
}

/* Réinitialise complètement la partie */
function reinitialiserPartie() {
    scoreJoueur = 0;
    scoreOrdinateur = 0;
    numeroManche = 0;
    partieTerminee = false;
    historiqueManches.length = 0;

    scoreJoueurEl.textContent = "0";
    scoreOrdinateurEl.textContent = "0";
    choixJoueurEl.textContent = "-";
    choixOrdinateurEl.textContent = "-";
    messageFinEl.textContent = "";
    listeHistoriqueEl.innerHTML = "";

    messageResultatEl.textContent = "Choisissez Pierre, Feuille ou Ciseaux pour commencer !";
    messageResultatEl.classList.remove("message-victoire", "message-defaite", "message-egalite");
    messageResultatEl.classList.add("message-neutre");

    activerBoutonsChoix(true);
}

/* Écouteurs d'événements */
document.addEventListener("DOMContentLoaded", function () {
    for (const bouton of boutonsChoix) {
        bouton.addEventListener("click", function () {
            const choixJoueur = bouton.getAttribute("data-choix");
            if (choixJoueur !== null) {
                jouerManche(choixJoueur);
            }
        });
    }

    boutonReinitialiser.addEventListener("click", reinitialiserPartie);
});