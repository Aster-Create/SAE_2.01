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
   * @param difficulty
   * @param collection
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
      const cartes = document.querySelectorAll('.card');
      let stop = false;
      let carte1;
      let carte2;
      cartes.forEach(card => {
          card.addEventListener('click', () => {
              if (stop) return;
              //Evite de pouvoir choisir deux fois la meme image d'affilee
              if (card == carte1) return;
              card.classList.add('flip');
              const front = card.querySelector('.card-front');
              const back = card.querySelector('.card-back');
              back.classList.remove('hidden');
              front.classList.add('hidden');
              if (!carte1) {
                  carte1 = card;
                  return;
              }
              carte2 = card;
              stop = true;
              const backCarte1 = carte1.querySelector('.card-back');
              const backCarte2 = carte2.querySelector('.card-back');
              const backImg1 = backCarte1.querySelector('img');
              const backImg2 = backCarte2.querySelector('img');
              if (backImg1.getAttribute('alt') == backImg2.getAttribute('alt')) {
                  carte1=null;
                  carte2=null;
                  stop = false;
              }
              else {
                  setTimeout(() => {
                      carte1.classList.remove('flip');
                      carte1.querySelector('.card-front').classList.remove('hidden');
                      carte1.querySelector('.card-back').classList.add('hidden');
                      carte2.classList.remove('flip');
                      carte2.querySelector('.card-front').classList.remove('hidden');
                      carte2.querySelector('.card-back').classList.add('hidden');
                      carte1=null;
                      carte2=null;
                      stop=false;
                  }, 1000);
              }
          })
      })
  }

  // Todo À compléter

}
