import {DOMManager} from './DOMManager.js';
import {Game} from './Game.js';
import {ApiService} from './ApiService.js';
// pour vérifier si le nombre de cartes requis est respecté
import { imagesPerso, nbImagesParDifficulte } from './ImportImages.js';

const domManager = new DOMManager();
const game = new Game();


document.querySelector('.game-form').addEventListener('submit', async function (event) {
  event.preventDefault();
    // Récupération des valeurs saisies par le joueur
    const pseudo = document.getElementById('pseudo').value;
    const difficulty = document.getElementById('difficulty').value;
    const collection = document.getElementById('collection').value;
    const mode = document.getElementById('mode').value;

    if (collection == "perso") {
        const paires = nbImagesParDifficulte(parseInt(difficulty));

        if (imagesPerso.length < paires) {
            alert(`Il faut au moins ${paires} images pour ce niveau de difficulté`);
            return;
        }
    }

  try {
    // Todo Spécifier les paramètres de createGame()
    const data = await ApiService.createGame(pseudo, difficulty);
    console.log('Success:', data, data.id);
    // Lance le jeu avec l'ID reçu, la difficulté et la collection choisie
    game.startGame(data.id, difficulty, collection, mode);
  } catch (error) {
    console.error('Error:', error);
    alert(error.message || 'Erreur lors de la création de la partie');
  }
});

// bouton thème jour/nuit
if (localStorage.getItem('theme') === 'clair') {
    document.body.classList.add('clair');
    document.getElementById('theme-checkbox').checked = true;
    document.getElementById('theme-label').textContent = "🌙";
}

// toggle thème jour/nuit
document.getElementById('theme-checkbox').addEventListener('change', () => {
    const body = document.body;
    const checkbox = document.getElementById('theme-checkbox');
    const label = document.getElementById('theme-label');

    if (checkbox.checked) {
        body.classList.add('clair');
        label.textContent = "🌙";
        localStorage.setItem('theme', 'clair');
    } else {
        body.classList.remove('clair');
        label.textContent = "☀️";
        localStorage.setItem('theme', 'sombre');
    }
});

//  récupère le thème sauvegardé au chargement de la page
if (localStorage.getItem('theme') === 'clair') {
    document.body.classList.add('clair');
    document.getElementById('theme-checkbox').checked = true;
    document.getElementById('theme-label').textContent = "🌙";
}

// toggle thème jour/nuit
document.getElementById('theme-checkbox').addEventListener('change', () => {
    const body = document.body;
    const checkbox = document.getElementById('theme-checkbox');
    const label = document.getElementById('theme-label');

    if (checkbox.checked) {
        body.classList.add('clair');
        label.textContent = "🌙";
        localStorage.setItem('theme', 'clair');
    } else {
        body.classList.remove('clair');
        label.textContent = "☀️";
        localStorage.setItem('theme', 'sombre');
    }
});