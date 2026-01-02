let questions = [
    {
        q: "HTML stands for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Text Mark Language",
            "None of these"
        ],
        answer: 0
    },
    {
        q: "CSS is used for?",
        options: [
            "Logic building",
            "Styling web pages",
            "Database connection",
            "Server side scripting"
        ],
        answer: 1
    },
    {
        q: "Which language runs in browser?",
        options: [
            "Java",
            "C",
            "Python",
            "JavaScript"
        ],
        answer: 3
    },
    {
        q: "JavaScript file extension is?",
        options: [
            ".java",
            ".js",
            ".html",
            ".css"
        ],
        answer: 1
    },
    {
        q: "Which tag is used for paragraph?",
        options: [
            "<div>",
            "<p>",
            "<h1>",
            "<span>"
        ],
        answer: 1
    },
    {
        q: "Which CSS property is used to change text color?",
        options: [
            "font-color",
            "text-color",
            "color",
            "bgcolor"
        ],
        answer: 2
    },
    {
        q: "Which symbol is used for comments in JavaScript?",
        options: [
            "//",
            "<!-- -->",
            "#",
            "**"
        ],
        answer: 0
    },
    {
        q: "Which HTML tag is used for image?",
        options: [
            "<image>",
            "<img>",
            "<pic>",
            "<src>"
        ],
        answer: 1
    },
    {
        q: "Which CSS property controls spacing inside element?",
        options: [
            "margin",
            "border",
            "padding",
            "spacing"
        ],
        answer: 2
    },
    {
        q: "Which company developed JavaScript?",
        options: [
            "Google",
            "Microsoft",
            "Netscape",
            "Apple"
        ],
        answer: 2
    }
];

let index = 0;
let score = 0;

function loadQuestion() {
    document.getElementById("question").innerText = questions[index].q;
    let buttons = document.querySelectorAll(".options button");
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].innerText = questions[index].options[i];
        buttons[i].style.background = "#f1f1f1";
        buttons[i].style.color = "black";
    }
}

function checkAnswer(selected) {
    let buttons = document.querySelectorAll(".options button");

    if (selected === questions[index].answer) {
        buttons[selected].style.background = "#2ecc71"; // green
        buttons[selected].style.color = "white";
        score++;
    } else {
        buttons[selected].style.background = "#e74c3c"; // red
        buttons[selected].style.color = "white";
    }
}

function nextQuestion() {
    index++;
    if (index < questions.length) {
        loadQuestion();
    } else {
        document.getElementById("question").innerText = "Quiz Finished 🎉";
        document.querySelector(".options").style.display = "none";
        document.getElementById("nextBtn").style.display = "none";
        document.getElementById("score").innerText =
            "Your Score: " + score + " / " + questions.length;
    }
}

loadQuestion();
