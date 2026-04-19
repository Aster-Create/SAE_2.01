import {DOMManager} from './DOMManager.js';
import {Game} from './Game.js';
import {ApiService} from './ApiService.js';

const domManager = new DOMManager();
const game = new Game();


document.querySelector('.game-form').addEventListener('submit', async function (event) {
  event.preventDefault();
    // Récupération des valeurs saisies par le joueur
    const pseudo = document.getElementById('pseudo').value;
    const difficulty = document.getElementById('difficulty').value;
    const collection = document.getElementById('collection').value;

  try {
    // Todo Spécifier les paramètres de createGame()
    const data = await ApiService.createGame(pseudo, difficulty);
    console.log('Success:', data, data.id);

    // Lance le jeu avec l'ID reçu, la difficulté et la collection choisie
    game.startGame(data.id, difficulty, collection);
  } catch (error) {
    console.error('Error:', error);
    alert(error.message || 'Erreur lors de la création de la partie');
  }
});
