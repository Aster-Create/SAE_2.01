const choixCollection = document.getElementById("collection");
const ContainerImagesPersos = document.getElementById("import-img")
export let imagesPerso = [];
/**
 * Affiche le bloc d'import des images lorsque la collection "Personnalisé" est choisi
 */
choixCollection.addEventListener("change", () => {
    if (choixCollection.value == "perso") {
        ContainerImagesPersos.style.display = "block";
    } else {
        ContainerImagesPersos.style.display = "none";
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


const difficulte = document.getElementById("difficulty");
const inputFile = document.getElementById("images-persos");

/**
 * Ajoute les images au fur et à mesure des imports. Habituellement, le navigateur ne garde que le dernier import
 */
inputFile.addEventListener("change", (e) => {
    imagesPerso = [
        ...imagesPerso,
        ...Array.from(e.target.files)
    ];
});

difficulte.addEventListener("change", () => {
    const paires = nbImagesParDifficulte(parseInt(difficulte.value));

    if (imagesPerso.length > 0 && imagesPerso.length < paires) {
        alert(`Il faut au moins ${paires} images`);
    }
});