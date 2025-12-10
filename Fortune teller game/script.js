const answers = [
    "It is certain",
    "Yes Definitely",
    "Chances are Good",
    "Signs point to Yes",
    "My source say no",
    "Chances are not so good",
    "Very Doubtful",
    "404 Error: Fate not found",
    "Only if do a Hardwork first",
    "You are about to die",
    "The Star say.. meh",
    "Ask you dog they know better",
    "Computer says no",
    "Iam on a coffee break ask later",
    "Yes, but you won't like the consequences ",
    "You need to consult a doctor",
    "Your wifi connection to destiny is weak",
    "Chances are Great ... for someone else ."
];
const getAnswerButton = document.querySelector("#get-answer-btn");
const asnwerDisplay = document.querySelector("#answer");

function showRandomAnswer(){
    const randomIndex = Math.floor(Math.random()*answers.length);
    const randomAnswer = answers[randomIndex];
    asnwerDisplay.textContent = randomAnswer;
}
getAnswerButton.addEventListener("click", showRandomAnswer);
