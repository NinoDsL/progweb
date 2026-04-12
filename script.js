const mesParadoxes = [
    "Bateau de Thésée", 
    "Grand-Père", 
    "Schrödinger", 
    "Menteur", 
    "Omnipotence", 
    "Condamné à mort"
];

const quizData = [
    { q: "Quel paradoxe se questionne sur l'identité et la personne ?", r: "Bateau de Thésée" },
    { q: "Quel paradoxe est censé réfuter l'idée du voyage temporel", r: "Grand-Père" },
    { q: "Quel paradoxe te surprends dans tous les cas malgré la réflexion que tu y apporte ?", r: "Condamné à mort" },
    { q: "Quel paradoxe nous bloque dans une boucle infinie de vrai et de faux ?", r: "Menteur" },
    { q: "Quel paradoxe à été créé pour réfuter les théories quantiques", r: "Schrödinger" },
    { q: "Quel paradoxe à été utilisé pour réfuter l'existence de Dieu", r: "Omnipotence" }
];

let indexQuestion = 0;

const btnCommencer = document.getElementById('question-text');

btnCommencer.onclick = function() {
    indexQuestion = 0; 
    btnCommencer.style.pointerEvents = "none"; 
    afficherQuestion();
};

function afficherQuestion() {
    const feedback = document.getElementById('feedback');
    const container = document.getElementById('options-container');
    const questionTexte = document.getElementById('question-text');
    const btnRestart = document.getElementById('restart-btn');

    feedback.innerText = "";
    container.innerHTML = ""; 

    if (indexQuestion < quizData.length) {
        questionTexte.innerText = quizData[indexQuestion].q;
        btnRestart.style.display = "none";

        mesParadoxes.forEach(nom => {
            const btn = document.createElement('button');
            btn.innerText = nom;
            btn.onclick = () => verifierReponse(nom);
            container.appendChild(btn);
        });
    } else {
        questionTexte.innerText = "Bravo ! Tu as fini le quiz. 🎉";
        btnRestart.style.display = "inline-block";
    }
}

function verifierReponse(choix) {
    if (choix === quizData[indexQuestion].r) {
        indexQuestion++;
        afficherQuestion();
    } else {
        document.getElementById('feedback').innerText = "Faux ! Réessaie. 🤔";
        document.getElementById('feedback').style.color = "red";
    }
}

document.getElementById('restart-btn').onclick = function() {
    indexQuestion = 0;
    document.getElementById('question-text').style.pointerEvents = "auto";
    document.getElementById('question-text').innerText = "Commencer";
    document.getElementById('options-container').innerHTML = "";
    document.getElementById('feedback').innerText = "";
    this.style.display = "none";
};