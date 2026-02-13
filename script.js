let clickCount = 0; // Compteur pour le nombre de clics sur "Non"

// Tableau des messages à afficher après chaque clic sur "Non"
const messages = [
    "Je te laisse une chance, ta main a du glisser",
    "Deux fois de suite, c'est bizarres unh",
    "C'est ça tu fais Irinah ?",
    "Ah d'accord, tandremo tsy mazaka ara",
    "Je vais voler ton lit fa ataovy ara",
    "Ay mbola sahy ? alaiko hatraminy bottes ara",
    "Hamono tena za zany, dia engarako isan'andro foana foana foana",
    "Bon tu ne me laisses pas le choix.",
    "Je vais me battre avec lui",
    "J'ai gagné",
    "Mbola non foana ?",
    "Bon, forcing amzay noho miainga eto."
];

// Tableau des images pour chaque clic
const images = [
    "images/chat1.jpg",
    "images/chat2.jpg",
    "images/chat3.jpg",
    "images/chat4.jpg",
    "images/chat5.jpg",
    "images/chat6.jpg",
    "images/chat7.jpg",
    "images/chat8.jpg",
    "images/chat9.jpg",
    "images/chat10.jpg",
    "images/chat11.jpg",
    "images/chat12.jpg"
];

// Fonction pour afficher un nouveau message et une nouvelle image
function displayMessage(message) {
    let messagesDiv = document.getElementById("messages");
    let newMessage = document.createElement("p");
    newMessage.textContent = message;

    // Masquer tous les messages précédents
    messagesDiv.innerHTML = ""; // Réinitialiser les anciens messages
    messagesDiv.appendChild(newMessage);
}

// Fonction pour afficher une nouvelle image
function displayImage(imagePath) {
    let imagesDiv = document.getElementById("images");
    let newImage = document.createElement("img");
    newImage.src = imagePath;

    // Masquer toutes les images précédentes
    imagesDiv.innerHTML = ""; // Réinitialiser les anciennes images
    imagesDiv.appendChild(newImage);
}

// Fonction pour générer une position aléatoire pour le bouton "Non"
function randomPosition() {
    return Math.floor(Math.random() * 400) - 200; // Déplacement horizontal et vertical aléatoire
}

// Fonction de gestion des clics
function handleChoice(choice) {
    console.log('Choix passé à handleChoice:', choice); // Log pour vérifier l'argument

    // Si le bouton "Non" est cliqué
    if (choice === 'no') {
        clickCount++; // Incrémenter le compteur de clics

        // Afficher le message et l'image correspondant au nombre de clics
        if (clickCount <= 12) {
            displayMessage(messages[clickCount - 1]); // Afficher le nouveau message
            displayImage(images[clickCount - 1]);     // Afficher la nouvelle image
        }

        // Après 12 clics, changer le bouton "Non" et afficher un grand "Oui"
        if (clickCount === 12) {
            let noButton = document.querySelector(".no-button");
            let yesButton = document.querySelector(".yes-button");

            // Remplacer le bouton "Non" par un "Oui" très grand
            noButton.style.display = "none"; // Masquer le bouton "Non"
            yesButton.textContent = "Oui";
            yesButton.classList.add("grow"); // Agrandir le bouton "Oui"
        }
    }

    // Si le bouton "Oui" est cliqué
    if (choice === 'yes') {
        let resultDiv = document.getElementById("result");
        resultDiv.innerHTML = "<span class='heart-animation'>💚 Oueeeeeeee! Je t'aime énormément et je ferai tout pour toi, même si je ne le montre pas toujours. Bisous je t'aime beeee chérie nakaaaa 💚</span>";

        resultDiv.style.display = "block";


        // Cacher les images après le clic sur "Oui"        let imagesDiv = document.getElementById("images");        let imagesDiv = document.getElementById("images");        let imagesDiv = document.getElementById("images");
        let imagesDiv = document.getElementById("images");
        imagesDiv.style.display = "none";
    }           

    
}