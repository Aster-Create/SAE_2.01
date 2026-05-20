import {nbImagesParDifficulte} from './ImportImages.js'
export class DOMManager {

    /**
     * Ajoute toutes les images d'une collection sur le gameBoard
     * @param {Image[]} images
     */
    createCards(images) {
        const gameBoard = document.querySelector('.game-board');


        /**
         * Voici un exemple de contenu de card permettant de contenir une partie masqué
         * et l'image qui doit être révélée.
         *
         <div class="card-inner">
         <div class="card-front">
         <img src="./assets/images/mask1.jpg" alt="Hidden card">
         </div>
         <div class="card-back hidden">
         <img src="${image.url}" alt="${image.name}">
         </div>
         </div>
         */

        for (let image of images) {
            const newDivCard = createDiv("card");
            gameBoard.append(newDivCard);

            const newDivInner = createDiv("card-inner");
            newDivCard.append(newDivInner);

            const newDivFront = createDiv("card-front");
            newDivInner.append(newDivFront);

            newDivFront.append(createImg("./assets/images/mask1.jpg", "Hidden card"));

            const newDivBack = createDiv("card-back hidden");
            newDivInner.append(newDivBack);
            newDivBack.append(createImg(`${image.url}`, `${image.name}`));
        }

    }


    /**
     *
     * @param {Image[]} images
     * @param level
     * @returns {*[]}
     * @constructor
     */
    SelectImgByLevel(images, level) {
        const nbCartes = nbImagesParDifficulte(parseInt(level));
        const jeuDeCartes = images.slice(0, nbCartes);
        // créé un tableau avec deux fois les cartes pour créer les paires
        const paires = [...jeuDeCartes, ...jeuDeCartes];
        return paires.sort(() => Math.random() - 0.5);
    }


    afficherEcranFin(gagne, abandon, temps) {
        // on cache le plateau de jeu
        const gameArea = document.querySelector('.game-area');
        gameArea.classList.add('hidden');

        // on récupère l'écran de fin dans le HTML
        const ecranFin = document.getElementById('ecran-fin');
        ecranFin.classList.remove('hidden');

        const gif = document.getElementById('fin-gif');
        if (gagne == true) {
            gif.src = "./assets/images/gagne.gif";
        } else {
            gif.src = "./assets/images/abandon.gif";
        }
        const titre = document.getElementById('fin-titre');
        if (gagne == true) {
            titre.textContent = "Vous avez gagné !";
        } else if (abandon== true){
            titre.textContent = "Partie abandonnée";
        }
        else {
            titre.textContent = "Partie perdue !";
        }

        // on affiche le temps
        const tempsFin = document.getElementById('fin-temps');
        tempsFin.textContent = "Temps : " + temps;

        // quand on clique sur rejouer on recharge la page
        const boutonRejouer = document.getElementById('bouton-rejouer');
        boutonRejouer.addEventListener('click', () => {
            location.reload();
        });

    }
}

/**
 * Créé un élément div et ajoute les classes souhaitées
 * @param classes
 * @returns {HTMLDivElement}
 */
function createDiv(classes){
    const newDiv = document.createElement('div');
    newDiv.className=classes;
    return newDiv;
}

/**
 * Créé un élément image et ajoute ses attribus
 * @param src
 * @param alt
 * @returns {HTMLImageElement}
 */
function createImg(src,alt){
    const newImg = document.createElement('img');
    newImg.src=src;
    newImg.alt=alt;
    return newImg;
}
