// Les bonnes reponses du quiz (question 1 -> "a", question 2 -> "b", ...)
let bonnesReponses = ["a", "b", "c", "a", "b", "c", "b", "a", "c", "b"];

// Le texte de chaque bonne reponse, pour l'afficher a la fin
let textesReponses = [
    "HyperText Markup Language",
    "<h1>",
    "<a>",
    "color",
    "<link rel=\"stylesheet\" href=\"style.css\">",
    "<nav>",
    "alt",
    "JavaScript",
    "document.getElementById()",
    "radio"
];

// Cette fonction est appelee quand on clique sur le bouton "Valider"
function corriger() {
    let note = 0;
    let liste = "";

    for (let i = 0; i < bonnesReponses.length; i++) {
        // nom du groupe de boutons radio : q1, q2, ... q10
        let nom = "q" + (i + 1);

        // on recupere le bouton radio coche pour cette question (null si aucun)
        let choix = document.querySelector("input[name='" + nom + "']:checked");

        // on transforme < et > pour qu'ils s'affichent comme du texte
        let reponse = textesReponses[i].replace(/</g, "&lt;").replace(/>/g, "&gt;");

        if (choix != null && choix.value == bonnesReponses[i]) {
            note = note + 1;
            liste = liste + "<li class='juste'>Question " + (i + 1) + " : " + reponse + " (juste)</li>";
        } else {
            liste = liste + "<li class='faux'>Question " + (i + 1) + " : " + reponse + " (faux)</li>";
        }
    }

    // on affiche la note et la liste des bonnes reponses dans la div "resultat"
    document.getElementById("resultat").innerHTML =
        "<h3>Votre note : " + note + " / " + bonnesReponses.length + "</h3>" +
        "<p>Les bonnes réponses :</p>" +
        "<ol>" + liste + "</ol>";
}
