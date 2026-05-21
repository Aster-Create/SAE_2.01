const contexteAudio = new AudioContext();

function jouerBip(frequence, duree, type = 'sine', volume = 0.3) {
    if (contexteAudio.state === 'suspended') {
        contexteAudio.resume();
    }
    const oscillateur = contexteAudio.createOscillator();
    const gainNoeud = contexteAudio.createGain();
    oscillateur.connect(gainNoeud);
    gainNoeud.connect(contexteAudio.destination);
    oscillateur.type = type;
    oscillateur.frequency.value = frequence;
    gainNoeud.gain.value = volume;
    const maintenant = contexteAudio.currentTime;
    oscillateur.start(maintenant);
    gainNoeud.gain.exponentialRampToValueAtTime(0.001, maintenant + duree);
    oscillateur.stop(maintenant + duree);
}

export function sonClic() {
    jouerBip(600, 0.1, 'sine', 0.2);
}

export function sonPaireTrouvee() {
    jouerBip(500, 0.15, 'sine', 0.3);
    setTimeout(() => jouerBip(750, 0.2, 'sine', 0.3), 150);
}

export function sonMauvaisePioche() {
    jouerBip(200, 0.3, 'square', 0.2);
}

export function sonVictoire() {
    jouerBip(523, 0.15, 'sine', 0.4);
    setTimeout(() => jouerBip(523, 0.15, 'sine', 0.4), 150);
    setTimeout(() => jouerBip(659, 0.15, 'sine', 0.4), 300);
    setTimeout(() => jouerBip(523, 0.2,  'sine', 0.4), 450);
    setTimeout(() => jouerBip(698, 0.2,  'sine', 0.4), 650);
    setTimeout(() => jouerBip(784, 0.6,  'sine', 0.5), 850);
}

export function sonAbandon() {
    jouerBip(330, 0.4, 'square', 0.3);
    setTimeout(() => jouerBip(311, 0.4, 'square', 0.3), 350);
    setTimeout(() => jouerBip(294, 0.4, 'square', 0.3), 700);
    setTimeout(() => jouerBip(277, 0.8, 'square', 0.4), 1050);
}