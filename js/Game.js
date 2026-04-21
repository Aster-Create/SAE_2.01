import {imageCollections} from './ImageCollection.js';
import {ApiService} from './ApiService.js';
import {DOMManager} from './DOMManager.js';

export class Game {
  /**
   * @type {number} id identifiant de la partie en cours
   */
  #id;

  async endGame() {
    // Todo À compléter


    const idARemplacer = 1234;
    const nombreDePairesRestanteARemplacer = 5678;

    try {
      const result = await ApiService.updateGameResult(idARemplacer, nombreDePairesRestanteARemplacer);
      console.log('Fin de partie:', result);
    } catch (error) {
      console.error('Error:', error);
      alert(error.message || 'Erreur lors de la fin de la partie');
    }

  }

  /**
   * Start a new game.
   * @param {number} id - The game ID.
   */
  startGame(id, difficulty, collection) {
    this.#id = id;
      //récupère le formulaire et le plateau dans le DOM
      const setupForm = document.querySelector('.setup-form');
      const gameArea = document.querySelector('.game-area');
      // cache le formulaire et affiche le plateau de jeu qui était caché au départ
      setupForm.classList.add('hidden');
      gameArea.classList.remove('hidden');
      const DomManager= new DOMManager();
      const jeuDImages=imageCollections[collection];
      DomManager.createCards(DomManager.SelectImgByLevel(jeuDImages, difficulty));
  }

  // Todo À compléter

}
