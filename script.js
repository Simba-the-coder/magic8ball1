const answers = [
    "Yes",
    "No",
    "Maybe",
    "Definitely",
    "Ask again later",
    "Very likely",
    "Without a doubt"
];

const askBtn = document.getElementById("askBtn");
const answer = document.getElementById("answer");

askBtn.addEventListener("click", () => {

    const question = document.getElementById("question").value;

    if(question.trim() === ""){
        answer.textContent = "Ask something!";
        return;
    }

    answer.textContent = "Thinking...";

    setTimeout(() => {

        const randomIndex =
            Math.floor(Math.random() * answers.length);

        answer.textContent = answers[randomIndex];

    }, 1000);

});