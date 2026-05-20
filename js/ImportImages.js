const choixCollection = document.getElementById("collection");
const ContainerImagesPersos = document.getElementById("import-img")
const difficulte = document.getElementById("difficulty");
const inputFile = document.getElementById("images-persos");

//Tableau des images importées
export let imagesPerso = [];
const maxImagesImport = 8;
/**
 * Affiche le bloc d'import des images lorsque la collection "Personnalisé" est choisi
 * le retire sinon
 */
choixCollection.addEventListener("change", () => {
    if (choixCollection.value == "perso") {
        ContainerImagesPersos.style.display = "block";
    } else {
        ContainerImagesPersos.style.display = "none";
        imagesPerso = [];
        inputFile.value='';
    }
})

/**
 * Retourne le nombre d'images nécessaires à importer en fonction du niveau de difficulté choisi
 * @param difficulte
 * @returns {number}
 */
export function nbImagesParDifficulte(difficulte){
    switch(difficulte){
        case 1 :
            return 4;
        case 2 :
            return 6;
        case 3 :
            return 8;
    }
}


/**
 * Permet de mettre les images importées dans le même format que les autres collections
 * @param img
 * @param maxImg
 * @returns {images[]}
 * @constructor
 */
export function GetImgPerso(img, maxImg){
    const images = [];

    for (let i = 0; i < img.length && images.length < maxImg; i++) {
        const file = img[i];

        images.push({
            id: i + 1,
            name: file.name,
            url: URL.createObjectURL(file)
        });
    }

    return images;
}


/**
 * Ajoute les images au fur et à mesure des imports. Habituellement, le navigateur ne garde que le dernier import
 */
inputFile.addEventListener("change", (e) => {
    let imagesImport = Array.from(e.target.files);
    //Plafonne le nombre maximal de fichiers importés
    if(imagesImport.length+imagesPerso.length>maxImagesImport){
        alert(`Vous ne pouvez importer qu'au maximum 8 images. Vous en avez déjà importé ${imagesPerso.length} image(s)`);
        return;
    }
    //Supprime les doublons
    imagesPerso = suppImgDoubles([
        ...imagesPerso,
        ...imagesImport
    ]);

});

/**
 * Vérifie que le nombre d'images nécessaire pour le niveau de jeu est respecté
 */
difficulte.addEventListener("change", () => {
    const paires = nbImagesParDifficulte(parseInt(difficulte.value));

    if (imagesPerso.length > 0 && imagesPerso.length < paires) {
        alert(`Il faut au moins ${paires} images`);
    }
});

function suppImgDoubles(images){
    let imagesImport = [...new Set(images)];
    imagesImport.sort((a,b) => a.lastModified - b.lastModified);
    let taille=imagesImport.length;
    for(let i=0; i<taille; ++i ){
        for (let j=0 ; j<taille; ++j) {
            if (parseInt(imagesImport[j].lastModified) == parseInt(imagesImport[i].lastModified) && i!=j) {
                imagesImport.splice(i, 1);
                --j;
                --taille;
            }
        }
    }
    return [...new Set(imagesImport)];
}