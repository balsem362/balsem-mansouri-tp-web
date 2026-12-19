

// Récupération des éléments HTML
const category = document.getElementById("category");
const valueInput = document.getElementById("value");
const fromUnit = document.getElementById("from-unit");
const toUnit = document.getElementById("to-unit");
const swapButton = document.getElementById("swap-button");
const result = document.getElementById("result");
const errorMessage = document.getElementById("error-message");


// Unités disponibles pour chaque catégorie
const units = {
    longueur: {
        km: 1000,
        m: 1,
        cm: 0.01,
        mm: 0.001
    },

    masse: {
        kg: 1000,
        g: 1,
        mg: 0.001
    },

    temperature: {
        "°C": "celsius",
        "°F": "fahrenheit",
        K: "kelvin"
    }
};


// Remplir les listes des unités
function updateUnits() {

    const selectedCategory = category.value;
    const categoryUnits = units[selectedCategory];

    fromUnit.innerHTML = "";
    toUnit.innerHTML = "";

    for (let unit in categoryUnits) {

        const option1 = document.createElement("option");
        option1.value = unit;
        option1.textContent = unit;

        const option2 = document.createElement("option");
        option2.value = unit;
        option2.textContent = unit;

        fromUnit.appendChild(option1);
        toUnit.appendChild(option2);
    }

    // Unités sélectionnées par défaut
    if (fromUnit.options.length > 1) {
        toUnit.selectedIndex = 1;
    }

    convert();
}


// Convertir une température vers Celsius
function toCelsius(value, unit) {

    if (unit === "°C") {
        return value;
    }

    if (unit === "°F") {
        return (value - 32) * 5 / 9;
    }

    if (unit === "K") {
        return value - 273.15;
    }
}


// Convertir Celsius vers l'unité demandée
function fromCelsius(value, unit) {

    if (unit === "°C") {
        return value;
    }

    if (unit === "°F") {
        return (value * 9 / 5) + 32;
    }

    if (unit === "K") {
        return value + 273.15;
    }
}


// Fonction principale de conversion
function convert() {

    errorMessage.textContent = "";
    result.textContent = "Le résultat apparaîtra ici";

    const value = valueInput.value.trim();

    // Vérifier si la valeur est vide
    if (value === "") {
        errorMessage.textContent = "Veuillez saisir une valeur.";
        return;
    }

    // Vérifier si la valeur est numérique
    const number = Number(value);

    if (!Number.isFinite(number)) {
        errorMessage.textContent = "Veuillez saisir une valeur numérique valide.";
        return;
    }

    const selectedCategory = category.value;
    const unit1 = fromUnit.value;
    const unit2 = toUnit.value;

    let convertedValue;

    // Conversion de longueur et de masse
    if (selectedCategory === "longueur" || selectedCategory === "masse") {

        const categoryUnits = units[selectedCategory];

        convertedValue = number * categoryUnits[unit1] / categoryUnits[unit2];

    }

    // Conversion de température
    else if (selectedCategory === "temperature") {

        const celsius = toCelsius(number, unit1);

        // Vérifier les températures inférieures au zéro absolu
        if (celsius < -273.15) {
            errorMessage.textContent = "Température inférieure au zéro absolu.";
            return;
        }

        convertedValue = fromCelsius(celsius, unit2);
    }

    // Afficher le résultat
    const roundedValue = Number(convertedValue.toFixed(4));

    result.textContent = number + " " + unit1 + " = " + roundedValue + " " + unit2;
}


// Inverser les unités
swapButton.addEventListener("click", function () {

    const temporaryUnit = fromUnit.value;

    fromUnit.value = toUnit.value;
    toUnit.value = temporaryUnit;

    convert();
});


// Événements
category.addEventListener("change", updateUnits);

valueInput.addEventListener("input", convert);

fromUnit.addEventListener("change", convert);

toUnit.addEventListener("change", convert);


// Initialisation
updateUnits();
