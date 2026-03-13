let questions = [
  /* PROGRAMMING QUESTIONS */

  {
    topic: "programming",
    question: "Which language runs in browser?",
    options: ["Java", "Python", "C", "JavaScript"],
    answer: "JavaScript",
  },
  {
    topic: "programming",
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "Home Tool Markup Language",
      "Hyperlinks Text Mark",
      "Hyper Tool ML",
    ],
    answer: "Hyper Text Markup Language",
  },
  {
    topic: "programming",
    question: "What does CSS stand for?",
    options: [
      "Central Style Sheets",
      "Cascading Style Sheets",
      "Computer Style Sheet",
      "Creative Style System",
    ],
    answer: "Cascading Style Sheets",
  },
  {
    topic: "programming",
    question: "Which symbol is used for comments in JS?",
    options: ["//", "##", "<!-- -->", "**"],
    answer: "//",
  },
  {
    topic: "programming",
    question: "Which company developed JavaScript?",
    options: ["Microsoft", "Netscape", "Google", "Oracle"],
    answer: "Netscape",
  },
  {
    topic: "programming",
    question: "Which keyword declares variable in JS?",
    options: ["var", "let", "const", "All of these"],
    answer: "All of these",
  },
  {
    topic: "programming",
    question: "Which HTML tag is used for link?",
    options: ["a", "link", "href", "url"],
    answer: "a",
  },
  {
    topic: "programming",
    question: "Which method prints output in console?",
    options: ["console.log()", "print()", "log.console()", "echo()"],
    answer: "console.log()",
  },
  {
    topic: "programming",
    question: "Which CSS property changes text color?",
    options: ["font-color", "text-color", "color", "background"],
    answer: "color",
  },
  {
    topic: "programming",
    question: "Which loop runs at least once?",
    options: ["for", "while", "do while", "foreach"],
    answer: "do while",
  },
  {
    topic: "programming",
    question: "Which operator compares value and type?",
    options: ["==", "===", "=", "!="],
    answer: "===",
  },
  {
    topic: "programming",
    question: "Which tag creates heading?",
    options: ["h1", "p", "title", "head"],
    answer: "h1",
  },
  {
    topic: "programming",
    question: "Which attribute adds image source?",
    options: ["src", "link", "href", "path"],
    answer: "src",
  },
  {
    topic: "programming",
    question: "Which HTML tag creates paragraph?",
    options: ["p", "text", "para", "pg"],
    answer: "p",
  },
  {
    topic: "programming",
    question: "Which property sets background color?",
    options: ["bgcolor", "background", "background-color", "color-bg"],
    answer: "background-color",
  },
  {
    topic: "programming",
    question: "Which language styles web pages?",
    options: ["HTML", "CSS", "Python", "Java"],
    answer: "CSS",
  },
  {
    topic: "programming",
    question: "Which function converts string to number?",
    options: ["Number()", "parseInt()", "Both", "None"],
    answer: "Both",
  },
  {
    topic: "programming",
    question: "Which HTML tag inserts line break?",
    options: ["br", "break", "lb", "hr"],
    answer: "br",
  },
  {
    topic: "programming",
    question: "Which symbol used for id selector?",
    options: [".", "#", "*", "@"],
    answer: "#",
  },
  {
    topic: "programming",
    question: "Which property sets font size?",
    options: ["font-size", "text-size", "size", "font"],
    answer: "font-size",
  },

  /* AI QUESTIONS */

  {
    topic: "ai",
    question: "AI stands for?",
    options: [
      "Artificial Intelligence",
      "Automated Internet",
      "Advanced Interface",
      "Artificial Internet",
    ],
    answer: "Artificial Intelligence",
  },
  {
    topic: "ai",
    question: "AI is a branch of?",
    options: ["Computer Science", "Physics", "Math", "Biology"],
    answer: "Computer Science",
  },
  {
    topic: "ai",
    question: "Which company develops ChatGPT?",
    options: ["Google", "OpenAI", "Meta", "IBM"],
    answer: "OpenAI",
  },
  {
    topic: "ai",
    question: "Machine learning is subset of?",
    options: ["AI", "Web", "Cloud", "Networking"],
    answer: "AI",
  },
  {
    topic: "ai",
    question: "Which language popular for AI?",
    options: ["Python", "C", "HTML", "PHP"],
    answer: "Python",
  },
  {
    topic: "ai",
    question: "AI used in?",
    options: ["Self driving cars", "Chatbots", "Recommendation systems", "All"],
    answer: "All",
  },
  {
    topic: "ai",
    question: "Robot intelligence called?",
    options: ["AI", "ML", "DL", "NLP"],
    answer: "AI",
  },
  {
    topic: "ai",
    question: "Speech recognition uses?",
    options: ["AI", "Cloud", "CSS", "HTML"],
    answer: "AI",
  },
  {
    topic: "ai",
    question: "Face recognition uses?",
    options: ["AI", "Blockchain", "Networking", "Database"],
    answer: "AI",
  },
  {
    topic: "ai",
    question: "Which AI field deals with language?",
    options: ["NLP", "CV", "DL", "ML"],
    answer: "NLP",
  },
  {
    topic: "ai",
    question: "AI used in medical diagnosis?",
    options: ["Yes", "No", "Rarely", "Never"],
    answer: "Yes",
  },
  {
    topic: "ai",
    question: "AI chatbot example?",
    options: ["ChatGPT", "Excel", "Word", "Chrome"],
    answer: "ChatGPT",
  },
  {
    topic: "ai",
    question: "AI used in recommendation?",
    options: ["Netflix", "Amazon", "YouTube", "All"],
    answer: "All",
  },
  {
    topic: "ai",
    question: "Deep learning based on?",
    options: ["Neural Networks", "Database", "Web", "Math"],
    answer: "Neural Networks",
  },
  {
    topic: "ai",
    question: "AI helps automation?",
    options: ["Yes", "No", "Sometimes", "Never"],
    answer: "Yes",
  },
  {
    topic: "ai",
    question: "AI used in gaming?",
    options: ["Yes", "No", "Rarely", "Never"],
    answer: "Yes",
  },
  {
    topic: "ai",
    question: "Which AI technique learns patterns?",
    options: ["Machine Learning", "HTML", "CSS", "SQL"],
    answer: "Machine Learning",
  },
  {
    topic: "ai",
    question: "Which AI process understands images?",
    options: ["Computer Vision", "NLP", "ML", "Cloud"],
    answer: "Computer Vision",
  },
  {
    topic: "ai",
    question: "AI voice assistants example?",
    options: ["Alexa", "Siri", "Google Assistant", "All"],
    answer: "All",
  },
  {
    topic: "ai",
    question: "AI future scope?",
    options: ["High", "Low", "None", "Ending"],
    answer: "High",
  },

  /* GENERAL KNOWLEDGE */

  {
    topic: "general",
    question: "Capital of India?",
    options: ["Delhi", "Mumbai", "Chennai", "Kolkata"],
    answer: "Delhi",
  },
  {
    topic: "general",
    question: "National animal of India?",
    options: ["Tiger", "Lion", "Elephant", "Leopard"],
    answer: "Tiger",
  },
  {
    topic: "general",
    question: "National bird?",
    options: ["Peacock", "Sparrow", "Crow", "Parrot"],
    answer: "Peacock",
  },
  {
    topic: "general",
    question: "Largest ocean?",
    options: ["Pacific", "Atlantic", "Indian", "Arctic"],
    answer: "Pacific",
  },
  {
    topic: "general",
    question: "Currency of India?",
    options: ["Rupee", "Dollar", "Euro", "Yen"],
    answer: "Rupee",
  },
  {
    topic: "general",
    question: "Earth satellite?",
    options: ["Moon", "Mars", "Sun", "Venus"],
    answer: "Moon",
  },
  {
    topic: "general",
    question: "Fastest land animal?",
    options: ["Cheetah", "Lion", "Tiger", "Horse"],
    answer: "Cheetah",
  },
  {
    topic: "general",
    question: "Largest continent?",
    options: ["Asia", "Africa", "Europe", "Australia"],
    answer: "Asia",
  },
  {
    topic: "general",
    question: "Water formula?",
    options: ["H2O", "CO2", "O2", "NaCl"],
    answer: "H2O",
  },
  {
    topic: "general",
    question: "Planet closest to sun?",
    options: ["Mercury", "Earth", "Venus", "Mars"],
    answer: "Mercury",
  },
  {
    topic: "general",
    question: "Red planet?",
    options: ["Mars", "Jupiter", "Saturn", "Earth"],
    answer: "Mars",
  },
  {
    topic: "general",
    question: "Human blood color?",
    options: ["Red", "Blue", "Green", "Yellow"],
    answer: "Red",
  },
  {
    topic: "general",
    question: "Largest mammal?",
    options: ["Blue Whale", "Elephant", "Shark", "Giraffe"],
    answer: "Blue Whale",
  },
  {
    topic: "general",
    question: "Smallest continent?",
    options: ["Australia", "Europe", "Antarctica", "Africa"],
    answer: "Australia",
  },
  {
    topic: "general",
    question: "Sun is a?",
    options: ["Star", "Planet", "Comet", "Asteroid"],
    answer: "Star",
  },
  {
    topic: "general",
    question: "India independence year?",
    options: ["1947", "1950", "1930", "1945"],
    answer: "1947",
  },
  {
    topic: "general",
    question: "National flower?",
    options: ["Lotus", "Rose", "Lily", "Tulip"],
    answer: "Lotus",
  },
  {
    topic: "general",
    question: "Largest desert?",
    options: ["Sahara", "Gobi", "Thar", "Arabian"],
    answer: "Sahara",
  },
  {
    topic: "general",
    question: "Who discovered gravity?",
    options: ["Newton", "Einstein", "Tesla", "Edison"],
    answer: "Newton",
  },
  {
    topic: "general",
    question: "Earth shape?",
    options: ["Sphere", "Flat", "Square", "Triangle"],
    answer: "Sphere",
  },
];

let filteredQuestions = [];
let current = 0;
let score = 0;
let selectedAnswer = null;

const startBtn = document.getElementById("startBtn");
const quizBox = document.getElementById("quizBox");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");

startBtn.onclick = () => {
  let topic = document.getElementById("topic").value;

  filteredQuestions = questions.filter((q) => q.topic === topic);

  document.querySelector(".setup").classList.add("hide");
  quizBox.classList.remove("hide");

  loadQuestion();
};

function loadQuestion() {
  selectedAnswer = null;

  let q = filteredQuestions[current];

  questionEl.innerText = current + 1 + ". " + q.question;

  optionsEl.innerHTML = "";

  q.options.forEach((option) => {
    let btn = document.createElement("button");

    btn.innerText = option;

    btn.onclick = () => {
      selectedAnswer = option;

      document.querySelectorAll("#options button").forEach((b) => {
        b.style.background = "#334155";
      });

      btn.style.background = "#22c55e";
    };

    optionsEl.appendChild(btn);
  });
}

nextBtn.onclick = () => {
  if (selectedAnswer === null) {
    alert("Select answer first");
    return;
  }

  if (selectedAnswer === filteredQuestions[current].answer) {
    score++;
  }

  current++;

  if (current < filteredQuestions.length) {
    loadQuestion();
  } else {
    showResult();
  }
};

function showResult() {
  quizBox.classList.add("hide");

  document.getElementById("resultBox").classList.remove("hide");

  let percent = Math.round((score / filteredQuestions.length) * 100);

  document.getElementById("scoreText").innerText =
    "Score: " +
    score +
    " / " +
    filteredQuestions.length +
    " (" +
    percent +
    "%)";
}
