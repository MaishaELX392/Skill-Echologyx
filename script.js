// --- 1. DATA STORAGE ---
const frontendSkills = [
  {
    title: "HTML5",
    desc: "HTML5 is a markup language used for structuring and presenting content on the World Wide Web.",
    logo: "images/html5-logo.png",
  },
  {
    title: "CSS3",
    desc: "CSS is designed to enable the separation of presentation and content, including layout, colors, and fonts",
    logo: "images/css3-logo.png",
  },
  {
    title: "Bootstrap",
    desc: "Bootstrap utilizes Sass for a modular and customizable architecture.",
    logo: "images/bootstrap-logo.png",
  },
  {
    title: "Javascript",
    desc: "JJavaScript (JS) is a lightweight, interpreted, or just-in-time compiled programming language with first-class functions. ",
    logo: "images/javascript-logo.png",
  },
  {
    title: "jQuery",
    desc: "jQuery is a fast, small, and feature-rich JavaScript library. It makes things like HTML document traversal and manipulation",
    logo: "images/jquery-logo.png",
  },
  {
    title: "ES6",
    desc: "JavaScript ES6 is the newer version of JavaScript that was introduced in 2015. ",
    logo: "images/es6-logo.png",
  },
  {
    title: "npm Script",
    desc: "An npm script is a convenient way to bundle common shell commands for your project.",
    logo: "images/npm-logo.png",
  },
  {
    title: "TypeScript",
    desc: "TypeScript is a strongly typed programming language that builds on JavaScript, giving you better tooling at any scale. ",
    logo: "images/typescript-logo.png",
  },
  {
    title: "React.js",
    desc: "React is a JavaScript library developed by Facebook which, among other things, was used to build Instagram.com.",
    logo: "images/react-logo.png",
  },
  {
    title: "Angular.js",
    desc: "AngularJS extends HTML with new attributes. AngularJS is perfect for Single Page Applications (SPAs).",
    logo: "images/angular-logo.png",
  },
  {
    title: "Vue.js",
    desc: "Vue.js is an open-source front end JavaScript framework for building user interfaces and single-page applications.",
    logo: "images/vue-logo.png",
  },
];

const backendSkills = [
  {
    title: "PHP",
    desc: "PHP is a server scripting language, and a powerful tool for making dynamic and interactive Web pages. ",
    logo: "images/php-logo.png",
  },
  {
    title: "Laravel",
    desc: "Laravel is a PHP web application framework with expressive, elegant syntax.",
    logo: "images/laravel-logo.png",
  },
  {
    title: "REST APIs",
    desc: "JavaScript ES6 is the newer version of JavaScript that was introduced in 2015. ",
    logo: "images/restapi-logo.png",
  },
  {
    title: "SQL database",
    desc: "SQL is a domain-specific language used in programming and designed for managing data held in a relational database management system",
    logo: "images/sql-logo.png",
  },
  {
    title: "C#",
    desc: "C# is a general-purpose, multi-paradigm programming language. C# encompasses static typing, functional, generic, object-oriented.",
    logo: "images/csharp-logo.png",
  },
  {
    title: "Ruby on rails",
    desc: "Ruby on Rails is a server-side web application, model–view–controller framework, for a database, a web service.",
    logo: "images/ruby-logo.png",
  },
  {
    title: "Node.js",
    desc: "Node.js is an open-source, cross-platform, back-end JavaScript runtime environment that runs on a JavaScript Engine.",
    logo: "images/node-logo.png",
  },
  {
    title: "Python",
    desc: "Python is a high-level, interpreted, general-purpose programming language. Its design philosophy emphasizes code readability with the use of significant indentation.",
    logo: "images/python-logo.png",
  },
];

const fullstackSkills = [
  {
    title: "HTML5",
    desc: "HTML5 is a markup language used for structuring and presenting content on the World Wide Web.",
    logo: "images/html5-logo.png",
  },
  {
    title: "Bootstrap",
    desc: "Bootstrap utilizes Sass for a modular and customizable architecture.",
    logo: "images/bootstrap-logo.png",
  },
  {
    title: "Javascript",
    desc: "JJavaScript (JS) is a lightweight, interpreted, or just-in-time compiled programming language with first-class functions. ",
    logo: "images/javascript-logo.png",
  },
  {
    title: "npm Script",
    desc: "An npm script is a convenient way to bundle common shell commands for your project.",
    logo: "images/npm-logo.png",
  },
  {
    title: "React.js",
    desc: "React is a JavaScript library developed by Facebook which, among other things, was used to build Instagram.com.",
    logo: "images/react-logo.png",
  },
  {
    title: "Vue.js",
    desc: "Vue.js is an open-source front end JavaScript framework for building user interfaces and single-page applications.",
    logo: "images/vue-logo.png",
  },
  {
    title: "PHP",
    desc: "PHP is a server scripting language, and a powerful tool for making dynamic and interactive Web pages. ",
    logo: "images/php-logo.png",
  },
  {
    title: "REST APIs",
    desc: "JavaScript ES6 is the newer version of JavaScript that was introduced in 2015. ",
    logo: "images/restapi-logo.png",
  },
  {
    title: "C#",
    desc: "C# is a general-purpose, multi-paradigm programming language. C# encompasses static typing, functional, generic, object-oriented.",
    logo: "images/csharp-logo.png",
  },
  {
    title: "Python",
    desc: "Python is a high-level, interpreted, general-purpose programming language. Its design philosophy emphasizes code readability with the use of significant indentation.",
    logo: "images/python-logo.png",
  },
  {
    title: "Node.js",
    desc: "Node.js is an open-source, cross-platform, back-end JavaScript runtime environment that runs on a JavaScript Engine.",
    logo: "images/node-logo.png",
  },
  {
    title: "Ruby on rails",
    desc: "Ruby on Rails is a server-side web application, model–view–controller framework, for a database, a web service.",
    logo: "images/ruby-logo.png",
  },
];
// VARIABLES
let savedIndex = localStorage.getItem("quizProgress");
let currentQuestionIndex = savedIndex ? parseInt(savedIndex) : 0;

let userRole = localStorage.getItem("selectedRole");

function setRole(roleName) {
  localStorage.clear();
  localStorage.setItem("selectedRole", roleName);
  localStorage.setItem("quizProgress", "0");
}

//  MAIN CONTROLLER
document.addEventListener("DOMContentLoaded", function () {
  const path = window.location.pathname;
  const pageName = path.split("/").pop();

  if (pageName === "quiz.html") {
    displayQuestion();
  }

  if (pageName === "finalPage.html") {
    displayResults();
  }
});

//  QUIZ
function displayQuestion() {
  let activeList = [];
  if (userRole === "frontend") {
    activeList = frontendSkills;
  } else if (userRole === "backend") {
    activeList = backendSkills;
  } else if (userRole === "fullstack") {

    activeList = fullstackSkills;
  } else {
    activeList = frontendSkills.concat(backendSkills);
  }

  const currentSkill = activeList[currentQuestionIndex];

  if (currentSkill) {
    document.getElementById("tech-title").innerText = currentSkill.title;
    document.getElementById("tech-description").innerText = currentSkill.desc;
    document.getElementById("tech-logo").src = currentSkill.logo;
    document.getElementById("question-text").innerText =
      "Do you have knowledge about " + currentSkill.title + "?";

    const progressFill = document.getElementById("progress-fill");
    const totalQuestions = activeList.length;
    const progressPercentage =
      ((currentQuestionIndex + 1) / totalQuestions) * 100;
    progressFill.style.width = progressPercentage + "%";
  }
}

function handleAnswer(userAnswer) {
  let activeList = [];
  if (userRole === "frontend") {
    activeList = frontendSkills;
  } else if (userRole === "backend") {
    activeList = backendSkills;
  } else if (userRole === "fullstack") {
    activeList = fullstackSkills;
  } else {
    activeList = frontendSkills.concat(backendSkills);
  }

  const currentSkillName = activeList[currentQuestionIndex].title;
  localStorage.setItem(currentSkillName, userAnswer);

  if (currentQuestionIndex < activeList.length - 1) {
    currentQuestionIndex = currentQuestionIndex + 1;

    localStorage.setItem("quizProgress", currentQuestionIndex);

    displayQuestion();
  } else {
    window.location.href = "finalPage.html";
  }
}

//  FINAL PAGE
function displayResults() {
  const allResultItems = document.querySelectorAll(".skill-item");
  const summaryText = document.querySelector(".tech-description");

  if (userRole === "frontend") {
    summaryText.innerText = "Here is the summary of your Front-end skills.";
  } else if (userRole === "backend") {
    summaryText.innerText = "Here is the summary of your Back-end skills.";
  } else {
    summaryText.innerText = "Here is the summary of your Full Stack skills.";
  }

  allResultItems.forEach(function (item) {
    const skillName = item.innerText.trim();
    const savedAnswer = localStorage.getItem(skillName);

    let isFrontend = false;
    for (let i = 0; i < frontendSkills.length; i++) {
      if (frontendSkills[i].title === skillName) isFrontend = true;
    }

    let isBackend = false;
    for (let i = 0; i < backendSkills.length; i++) {
      if (backendSkills[i].title === skillName) isBackend = true;
    }

let isFullStack = false;
for (let i = 0; i < fullstackSkills.length; i++) {
  if (fullstackSkills[i].title === skillName) isFullStack = true;
}

    if (userRole === "frontend" && isFrontend === false) {
      item.style.display = "none";
    } else if (userRole === "backend" && isBackend === false) {
      item.style.display = "none";
    } else if (userRole === "fullstack" && isFullStack === false) {
      item.style.display = "none";
    }

    if (savedAnswer === "Yes") {
      item.classList.add("status-yes");
    } else {
      item.classList.add("status-no");
    }
  });
}
