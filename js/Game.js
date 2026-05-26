import {imageCollections} from './ImageCollection.js';
import {ApiService} from './ApiService.js';
import {DOMManager} from './DOMManager.js';
import {GetImgPerso, imagesPerso, nbImagesParDifficulte} from "./ImportImages.js";
import {sonClic, sonPaireTrouvee, sonMauvaisePioche, sonVictoire, sonAbandon} from "./Sons.js";
export class Game {
  /**
   * @type {number} id identifiant de la partie en cours
   */
  #id;
    /**
     * @type {number} nbPairesRestantes nombre de paires restantes
     */
  #nbPairesRestantes;
    /**
     * Stocke l'identifiant de l'intervalle du chronomètre.
     * @type {number}
     */
  #timer;
    /**
     * Nombre de secondes écoulées depuis le début de la partie.
     * @type {number}
     */
  #secondes;
/**
 * Indique si le chronomètre est en pause.
 * @type {boolean}
 */
#paused = false;

    /**
     * Indique si le joueur a gagné.
     * @type {boolean}
     */
    #gagne = false;

    #tempsMax;

    #coupsMax;

    #mode;
    #abandon;
  async endGame() {
      this.stopTimer();


    const idARemplacer = this.#id;
    const nombreDePairesRestanteARemplacer = this.#nbPairesRestantes;

    try {
      const result = await ApiService.updateGameResult(idARemplacer, nombreDePairesRestanteARemplacer);
      console.log('Fin de partie:', result);
    } catch (error) {
      console.error('Error:', error);
      alert(error.message || 'Erreur lors de la fin de la partie');
    }

      const temps = document.getElementById('timer').textContent;

      //appelle la méthode afficherEcranFin du DOMManager
      const domManager = new DOMManager();
      domManager.afficherEcranFin(this.#gagne, this.#abandon,  temps);

  }

  /**
   * Start a new game.
   * @param {number} id - The game ID.
   * @param difficulty
   * @param collection
   * @param mode
   */
  startGame(id, difficulty, collection, mode) {
      this.#id = id;
      this.#gagne = false;
      this.#abandon = false;
      this.#mode = parseInt(mode);
      let coups;
      if (this.#mode==2) {
          this.tempsMax= nbImagesParDifficulte(parseInt(difficulty))*8;
      }
      if (this.#mode==3) {
          this.#coupsMax=nbImagesParDifficulte(parseInt(difficulty))*4;
          this.coups = 1;
      }
      //récupère le formulaire et le plateau dans le DOM
      const setupForm = document.querySelector('.setup-form');
      const gameArea = document.querySelector('.game-area');
      // cache le formulaire et affiche le plateau de jeu qui était caché au départ
      setupForm.classList.add('hidden');
      gameArea.classList.remove('hidden');
      const DomManager = new DOMManager();
      //Récupère le jeu de cartes
      let jeuDImages;
      if (collection === "perso") {
          const files = document.querySelector("#images-persos").files;
          jeuDImages = GetImgPerso([...imagesPerso], nbImagesParDifficulte(parseInt(difficulty)))
      } else {
          jeuDImages = imageCollections[collection];
      }
      DomManager.createCards(DomManager.SelectImgByLevel(jeuDImages, difficulty));
      const cartes = document.querySelectorAll('.card');
      this.#nbPairesRestantes = cartes.length / 2;
      let stop = false;
      let carte1;
      let carte2;
      cartes.forEach(card => {
          card.addEventListener('click', () => {
              void this.clickOnCard(card, this.coups);
          })
      })

      // bouton abandon
      document.getElementById('abandon').addEventListener('click', () => {
          document.getElementById('popup-abandon').classList.remove('hidden');

          // si le joueur clique sur "Oui"
          document.getElementById('popup-oui').addEventListener('click', async () => {
              document.getElementById('popup-abandon').classList.add('hidden');
              const button = document.getElementById('abandon');
              button.disabled = true;
              this.#abandon=true;
              sonAbandon();
              await this.endGame();
          });

          // si le joueur clique sur "Non"
          document.getElementById('popup-non').addEventListener('click', () => {
              document.getElementById('popup-abandon').classList.add('hidden');
          });
      });




      // bouton pause chrono
      document.getElementById('pause-timer').addEventListener('click', () => {
          this.togglePause();
      });
    
      // lance le chronomètre dès que la partie commence
      this.startTimer();


      // cache les cartes déouvertes si on clique sur 'trier'
      document.querySelector('#trier').addEventListener('click', ()=>{
          //ne fait rien si le jeu est stoppé pour l'animation de la 2e carte
          if (this.stop) {
              return;
          }

          cartes.forEach((carte) =>{
              if (carte != this.carte1 && carte.classList.contains('flip')){
                    carte.classList.add('hidden');
                    carte.classList.add('trie');
              }
          })
      })
  }
    startTimer() {
        this.#secondes = 0;
        this.#paused = false;
        const timerElement = document.getElementById('timer');

        this.#timer = setInterval(() => {
            if (this.#paused) return;
            this.#secondes++;
            if (this.#secondes==this.tempsMax && this.#mode==2){
                this.#gagne= false;
                this.endGame();
            }
            const minutes = Math.floor(this.#secondes / 60);
            const secondes = this.#secondes % 60;

            timerElement.textContent = `${String(minutes).padStart(2, '0')}:${String(secondes).padStart(2, '0')}`;
        }, 1000);
    }
    stopTimer() {
        clearInterval(this.#timer);
    }
  
    togglePause() {
    this.#paused = !this.#paused;
    const btn = document.getElementById('pause-timer');
    btn.textContent = this.#paused ? '▶ Reprendre' : '⏸ Pause';
}
  
  
    /**
     * Gère le retournement des cartes.
     * Si c'est la première cliquée, elle est enregistrée.
     * Si c'est la seconde, elle est comparée à la première,
     * @param card
     */
    async clickOnCard(card, coups){
        //Evite de choisir une autre image pendant la seconde d'attente pour la paire fausse.
        if (this.stop) return;
        //Evite de jouer pendant la pause
        if (this.#paused) return;
        //Evite de pouvoir choisir deux fois la meme image d'affilee
        if (card === this.carte1) return;
        this.coups+=1;
        sonClic();
        card.classList.add('flip');
        const front = card.querySelector('.card-front');
        const back = card.querySelector('.card-back');
        if (front.classList.contains('hidden')) return;
        back.classList.remove('hidden');
        front.classList.add('hidden');
        if (!this.carte1) {
            this.carte1 = card;
            if (this.#coupsMax==coups && this.#mode==3) {
                this.gagne=false;
                await this.endGame();
            }
            return;
        }
        this.carte2 = card;
        this.stop = true;
        const backCarte1 = this.carte1.querySelector('.card-back');
        const backCarte2 = this.carte2.querySelector('.card-back');
        const backImg1 = backCarte1.querySelector('img');
        const backImg2 = backCarte2.querySelector('img');

        if (backImg1.getAttribute('alt') === backImg2.getAttribute('alt')) {
            this.#nbPairesRestantes -=1;
            sonPaireTrouvee();
            this.carte1.classList.add('decouvert');
            this.carte2.classList.add('decouvert');
            if(this.#nbPairesRestantes===0){
                this.#gagne = true;
                sonVictoire();
                await this.endGame();
            }
            else if (this.#mode==4){
                setTimeout(() => {
                    this.sabotage();
                }, 1000)
            }
            this.reset();
        }
        else {
            sonMauvaisePioche();
            setTimeout(() => {
                if (this.#coupsMax==coups && this.#mode==3) {
                    this.gagne=false;
                    this.endGame();
                }
                this.mauvaisePioche();
                if (this.#mode==4){
                    this.sabotage();
                }
            }, 1000);
        }

    }

    /**
     * Retourne les deux cartes sélectionnées.
     */
    mauvaisePioche(){
        [this.carte1, this.carte2].forEach(carte => {
            carte.classList.remove('flip');
            carte.querySelector('.card-front').classList.remove('hidden');
            carte.querySelector('.card-back').classList.add('hidden');
        })
        this.reset();
    }

    /**
     * Réinitialise les parametres des deux cartes.
     */
    reset(){
        this.carte1=null;
        this.carte2=null;
        this.stop = false;
    }

    sabotage (){
        const cartes = document.querySelectorAll('.card');
        let random1;
        do {
            random1 = Math.floor(Math.random() * cartes.length);
        }while(cartes[random1].classList.contains('trie') || cartes[random1].classList.contains('decouvert'))
        const board = document.querySelector('.game-board')
        let random2;
        do{
            random2 = Math.floor(Math.random()*cartes.length);
        }while (random2==random1 || cartes[random2].classList.contains('trie') || cartes[random2].classList.contains('decouvert'));
        const carteRandom1 = cartes[random1];
        cartes[random2].after(carteRandom1);
    }
}
