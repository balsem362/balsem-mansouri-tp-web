
// ==================================
// 1. MENU HAMBURGER
// ==================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Fermer le menu" : "Ouvrir le menu"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// Fermer le menu après avoir cliqué sur un lien

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Ouvrir le menu");

    });

});


// ==================================
// 2. FORMULAIRE DE RESERVATION
// ==================================

const reservationForm = document.getElementById("reservation-form");

const formMessage = document.getElementById("form-message");

const dateInput = document.getElementById("date");


// Empêcher de choisir une date passée

const today = new Date();

const year = today.getFullYear();

const month = String(today.getMonth() + 1).padStart(2, "0");

const day = String(today.getDate()).padStart(2, "0");

const todayDate = `${year}-${month}-${day}`;

dateInput.min = todayDate;


// Validation du formulaire

reservationForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Récupération des valeurs

    const nom = document.getElementById("nom").value.trim();

    const date = dateInput.value;

    const personnes = Number(
        document.getElementById("personnes").value
    );

    const telephone = document.getElementById("telephone").value.trim();


    // Vérification du nom

    if (nom.length < 3) {

        formMessage.textContent =
            "Veuillez saisir un nom valide (3 caractères minimum).";

            formMessage.className = "message-error";;

        return;

    }


    // Vérification de la date

    if (!date || date < todayDate) {

        formMessage.textContent =
            "Veuillez choisir une date valide.";

            formMessage.className = "message-error";;

        return;

    }


    // Vérification du nombre de personnes

    if (!Number.isInteger(personnes) || personnes < 1 || personnes > 20) {

        formMessage.textContent =
            "Le nombre de personnes doit être entre 1 et 20.";

            formMessage.className = "message-error";;

        return;

    }


    // Vérification du téléphone

    const phonePattern = /^[0-9+\s-]{8,15}$/;

    if (!phonePattern.test(telephone)) {

        formMessage.textContent =
            "Veuillez saisir un numéro de téléphone valide.";

            formMessage.className = "message-error";;

        return;

    }


    // Affichage du message de confirmation

    formMessage.textContent =
        "Merci " + nom +
        " ! Votre demande de réservation a été enregistrée.";

        formMessage.className = "message-success";;


    // Réinitialisation du formulaire

    reservationForm.reset();

    // Garder la date minimale après la réinitialisation

    dateInput.min = todayDate;

});
