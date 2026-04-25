/* =====================================================
   script.js — QuizMaster Logic

   TABLE OF CONTENTS
   -----------------
   1.  All Quiz Questions (5 topics × 5 questions)
   2.  State Variables
   3.  Utility Helpers
   4.  Topic Selection
   5.  Form Validation
   6.  Start Quiz
   7.  Show / Render a Question
   8.  Pick an Answer
   9.  Navigation (Next / Prev)
   10. Timer
   11. Show Result Page
   12. Result Page Buttons (Retake / Change Topic)
===================================================== */


/* ─────────────────────────────────────────────────
   1. ALL QUIZ QUESTIONS
   ─────────────────────────────────────────────────
   Structure:
   - name      → topic display name
   - questions → array of 5 question objects
       q → question text
       o → 4 options [A, B, C, D]
       a → index of correct option (0=A 1=B 2=C 3=D)
───────────────────────────────────────────────── */
var ALL_TOPICS = [

  /* ── Topic 0: Mathematics ── */
  {
    name: "Mathematics",
    questions: [
      { q: "What is 15 × 8?",
        o: ["110", "120", "125", "130"],
        a: 1 },   /* 120 */

      { q: "What is the square root of 144?",
        o: ["10", "11", "12", "13"],
        a: 2 },   /* 12 */

      { q: "What is 25% of 200?",
        o: ["25", "40", "50", "75"],
        a: 2 },   /* 50 */

      { q: "A triangle has angles 60° and 80°. What is the third angle?",
        o: ["30°", "40°", "50°", "60°"],
        a: 1 },   /* 40° */

      { q: "What is 2 to the power of 8?",
        o: ["64", "128", "256", "512"],
        a: 2 }    /* 256 */
    ]
  },

  /* ── Topic 1: Python ── */
  {
    name: "Python",
    questions: [
      { q: "Which keyword is used to define a function in Python?",
        o: ["func", "define", "def", "function"],
        a: 2 },   /* def */

      { q: "What is the output of: print(type(10))?",
        o: ["<class 'float'>", "<class 'int'>", "<class 'str'>", "<class 'num'>"],
        a: 1 },   /* <class 'int'> */

      { q: "Which symbol is used for single-line comments in Python?",
        o: ["//", "/*", "#", "--"],
        a: 2 },   /* # */

      { q: "What data type is the result of  3 / 2  in Python 3?",
        o: ["int", "float", "double", "string"],
        a: 1 },   /* float (gives 1.5) */

      { q: "Which built-in function returns the number of items in a list?",
        o: ["size()", "count()", "length()", "len()"],
        a: 3 }    /* len() */
    ]
  },

  /* ── Topic 2: Java ── */
  {
    name: "Java",
    questions: [
      { q: "Which keyword is used to create an object in Java?",
        o: ["create", "object", "new", "make"],
        a: 2 },   /* new */

      { q: "What is the correct way to print text in Java?",
        o: ["print('Hello')", "echo('Hello')", "System.out.println('Hello')", "console.log('Hello')"],
        a: 2 },   /* System.out.println */

      { q: "Which of these is NOT a primitive data type in Java?",
        o: ["int", "boolean", "String", "char"],
        a: 2 },   /* String is a class */

      { q: "What does JVM stand for?",
        o: ["Java Variable Machine", "Java Virtual Machine", "Java Verified Module", "Java Visual Method"],
        a: 1 },   /* Java Virtual Machine */

      { q: "Which access modifier makes a variable accessible only within its class?",
        o: ["public", "protected", "default", "private"],
        a: 3 }    /* private */
    ]
  },

  /* ── Topic 3: General English ── */
  {
    name: "General English",
    questions: [
      { q: "What is the synonym of the word 'Happy'?",
        o: ["Sad", "Joyful", "Angry", "Tired"],
        a: 1 },   /* Joyful */

      { q: "What is the antonym of the word 'Ancient'?",
        o: ["Old", "Historic", "Modern", "Classic"],
        a: 2 },   /* Modern */

      { q: "Choose the correct word: She _____ to school every day.",
        o: ["go", "goes", "going", "gone"],
        a: 1 },   /* goes */

      { q: "Which of the following is a NOUN?",
        o: ["Run", "Beautiful", "Quickly", "Happiness"],
        a: 3 },   /* Happiness */

      { q: "Which spelling is correct?",
        o: ["Recieve", "Receive", "Receve", "Receeve"],
        a: 1 }    /* Receive */
    ]
  },

  /* ── Topic 4: Computer Science ── */
  {
    name: "Computer Science",
    questions: [
      { q: "What does CPU stand for?",
        o: ["Central Process Unit", "Central Processing Unit", "Computer Processing Unit", "Control Processing Unit"],
        a: 1 },   /* Central Processing Unit */

      { q: "Which language is called the mother of all languages?",
        o: ["Python", "Java", "C", "Assembly"],
        a: 2 },   /* C */

      { q: "What does RAM stand for?",
        o: ["Read Access Memory", "Random Access Memory", "Run Access Memory", "Rapid Access Memory"],
        a: 1 },   /* Random Access Memory */

      { q: "Which data structure uses the LIFO (Last In First Out) principle?",
        o: ["Queue", "Array", "Stack", "Linked List"],
        a: 2 },   /* Stack */

      { q: "What is the binary representation of decimal 10?",
        o: ["1000", "1010", "1100", "1001"],
        a: 1 }    /* 1010 */
    ]
  }

];


/* ─────────────────────────────────────────────────
   2. STATE VARIABLES
   These hold the current state of the app
───────────────────────────────────────────────── */
var pickedTopic  = -1;     /* index of selected topic (-1 = nothing picked yet) */
var currentQ     = 0;      /* index of current question (0 = first) */
var score        = 0;      /* number of correct answers */
var answered     = false;  /* true once user clicks an answer on this question */
var timerSeconds = 30;     /* countdown value */
var timerID      = null;   /* interval ID — used to stop the timer */
var user         = {};     /* stores name, email, phone */


/* ─────────────────────────────────────────────────
   3. UTILITY HELPERS
───────────────────────────────────────────────── */

/* get(id) — short for document.getElementById(id) */
function get(id) {
  return document.getElementById(id);
}

/* showPage(id) — hides all pages, shows only the one we want */
function showPage(id) {
  var pages = ["page-register", "page-quiz", "page-result"];
  for (var i = 0; i < pages.length; i++) {
    get(pages[i]).classList.add("hidden");
  }
  get(id).classList.remove("hidden");
}


/* ─────────────────────────────────────────────────
   4. TOPIC SELECTION
   Called when user clicks any topic card
───────────────────────────────────────────────── */
function selectTopic(index) {
  pickedTopic = index;

  /* Remove "selected" from all topic cards */
  var cards = document.querySelectorAll(".topic-card");
  for (var i = 0; i < cards.length; i++) {
    cards[i].classList.remove("selected");
  }

  /* Add "selected" to the clicked card */
  get("topic-" + index).classList.add("selected");

  /* Clear any topic error message */
  get("err-topic").textContent = "";
}


/* ─────────────────────────────────────────────────
   5. FORM VALIDATION
   Checks name, email, phone and topic before starting
   Returns true if all are valid, false if anything is wrong
───────────────────────────────────────────────── */
function validateForm() {
  var ok = true;

  /* Check name — must not be empty */
  var name = get("input-name").value.trim();
  if (name === "") {
    get("input-name").classList.add("invalid");
    get("err-name").textContent = "Please enter your name.";
    ok = false;
  } else {
    get("input-name").classList.remove("invalid");
    get("err-name").textContent = "";
  }

  /* Check email — must contain @ and a dot */
  var email = get("input-email").value.trim();
  if (email === "" || !email.includes("@") || !email.includes(".")) {
    get("input-email").classList.add("invalid");
    get("err-email").textContent = "Please enter a valid email.";
    ok = false;
  } else {
    get("input-email").classList.remove("invalid");
    get("err-email").textContent = "";
  }

  /* Check phone — must be exactly 10 digits */
  var phone = get("input-phone").value.trim();
  if (!/^\d{10}$/.test(phone)) {
    get("input-phone").classList.add("invalid");
    get("err-phone").textContent = "Enter a 10-digit phone number.";
    ok = false;
  } else {
    get("input-phone").classList.remove("invalid");
    get("err-phone").textContent = "";
  }

  /* Check topic — must have selected one */
  if (pickedTopic === -1) {
    get("err-topic").textContent = "Please select a topic.";
    ok = false;
  }

  return ok;
}


/* ─────────────────────────────────────────────────
   6. START QUIZ
   Called when user clicks "Start Quiz →"
───────────────────────────────────────────────── */
function startQuiz() {
  /* Stop if form is not valid */
  if (!validateForm()) return;

  /* Save user details */
  user.name  = get("input-name").value.trim();
  user.email = get("input-email").value.trim();
  user.phone = get("input-phone").value.trim();

  /* Fill the quiz top bar */
  get("bar-topic").textContent = ALL_TOPICS[pickedTopic].name + " Quiz";
  get("bar-name").textContent  = user.name;
  get("bar-email").textContent = user.email;

  /* Reset to question 1, score 0 */
  currentQ = 0;
  score    = 0;

  showPage("page-quiz");
  renderQuestion();
}


/* ─────────────────────────────────────────────────
   7. SHOW / RENDER A QUESTION
   Draws the current question and 4 answer buttons
───────────────────────────────────────────────── */
function renderQuestion() {
  var topic    = ALL_TOPICS[pickedTopic];      /* selected topic object */
  var q        = topic.questions[currentQ];    /* current question object */
  var total    = topic.questions.length;       /* total questions (5) */

  answered = false;  /* reset answered flag */

  /* Update progress bar — e.g. question 2 of 5 = 40% width */
  get("progress-bar").style.width = ((currentQ + 1) / total * 100) + "%";

  /* Update question counter text */
  get("q-counter").textContent = "Question " + (currentQ + 1) + " of " + total;

  /* Show the question */
  get("q-text").textContent = q.q;

  /* Build the 4 answer buttons */
  var answersDiv = get("answers");
  answersDiv.innerHTML = "";  /* clear old buttons */

  var letters = ["A", "B", "C", "D"];

  for (var i = 0; i < q.o.length; i++) {
    /* Create the button */
    var btn = document.createElement("button");
    btn.className = "option-btn";

    /* Letter circle (A/B/C/D) */
    var circle = document.createElement("span");
    circle.className = "option-letter";
    circle.textContent = letters[i];

    /* Option text */
    var text = document.createElement("span");
    text.textContent = q.o[i];

    btn.appendChild(circle);
    btn.appendChild(text);

    /* Attach click handler — use closure to capture correct i */
    btn.onclick = (function(idx) {
      return function() { pickAnswer(idx); };
    })(i);

    answersDiv.appendChild(btn);
  }

  /* Disable Prev button on first question */
  get("btn-prev").disabled = (currentQ === 0);

  /* Change button text on last question */
  get("btn-next").textContent = (currentQ === total - 1) ? "Finish ✓" : "Next →";

  /* Start the 30-second timer */
  startTimer();
}


/* ─────────────────────────────────────────────────
   8. PICK AN ANSWER
   Called when user clicks one of the A B C D buttons
───────────────────────────────────────────────── */
function pickAnswer(chosen) {
  /* Ignore if already answered */
  if (answered) return;
  answered = true;

  /* Stop the timer */
  clearInterval(timerID);

  var correct = ALL_TOPICS[pickedTopic].questions[currentQ].a;

  /* Give score point if correct */
  if (chosen === correct) {
    score = score + 1;
  }

  /* Color the buttons: green = correct, red = wrong pick */
  var buttons = get("answers").querySelectorAll(".option-btn");
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].disabled = true;

    if (i === correct) {
      buttons[i].classList.add("correct");        /* always show correct in green */
    }
    if (i === chosen && chosen !== correct) {
      buttons[i].classList.add("wrong");          /* show wrong pick in red */
    }
  }
}


/* ─────────────────────────────────────────────────
   9. NAVIGATION — Next and Prev
───────────────────────────────────────────────── */

/* Called by "Next →" or "Finish ✓" button */
function goNext() {
  var total = ALL_TOPICS[pickedTopic].questions.length;

  if (currentQ < total - 1) {
    currentQ++;           /* move to next question */
    renderQuestion();
  } else {
    showResult();         /* all questions done — show results */
  }
}

/* Called by "← Prev" button */
function goPrev() {
  if (currentQ > 0) {
    currentQ--;           /* go back one question */
    renderQuestion();
  }
}


/* ─────────────────────────────────────────────────
   10. TIMER
   Counts down from 30 seconds per question
───────────────────────────────────────────────── */

/* Start a fresh 30-second countdown */
function startTimer() {
  clearInterval(timerID);   /* clear any existing timer */
  timerSeconds = 30;
  updateTimerDisplay();

  timerID = setInterval(function () {
    timerSeconds--;
    updateTimerDisplay();

    if (timerSeconds <= 0) {
      clearInterval(timerID);
      if (!answered) {
        autoSkip();           /* time ran out — auto skip */
      }
    }
  }, 1000);                   /* runs every 1 second */
}

/* Update the timer text and color on screen */
function updateTimerDisplay() {
  var el = get("timer");
  el.textContent = timerSeconds + "s";

  /* Blink red when 10 seconds or less remain */
  if (timerSeconds <= 10) {
    el.className = "timer urgent";
  } else {
    el.className = "timer";
  }
}

/* Auto-skip: highlight correct answer, then move to next after 1.4s */
function autoSkip() {
  answered = true;
  var correct = ALL_TOPICS[pickedTopic].questions[currentQ].a;

  /* Show the correct answer in green */
  var buttons = get("answers").querySelectorAll(".option-btn");
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].disabled = true;
    if (i === correct) {
      buttons[i].classList.add("correct");
    }
  }

  /* Wait 1.4 seconds then go to next */
  setTimeout(function () {
    var total = ALL_TOPICS[pickedTopic].questions.length;
    if (currentQ < total - 1) {
      currentQ++;
      renderQuestion();
    } else {
      showResult();
    }
  }, 1400);
}


/* ─────────────────────────────────────────────────
   11. SHOW RESULT PAGE
───────────────────────────────────────────────── */
function showResult() {
  clearInterval(timerID);

  var total   = ALL_TOPICS[pickedTopic].questions.length;
  var percent = Math.round((score / total) * 100);

  /* Pick emoji, title, message and grade based on % */
  var emoji, title, msg, grade, color;

  if (percent >= 80) {
    emoji = "🏆";  title = "Excellent!";     msg = "Outstanding performance!";
    grade = "A";   color = "#10b981";   /* green */

  } else if (percent >= 60) {
    emoji = "👍";  title = "Good Job!";       msg = "Solid effort, keep it up!";
    grade = "B";   color = "#6C63FF";   /* purple */

  } else if (percent >= 40) {
    emoji = "📚";  title = "Keep Studying!";  msg = "Review the topic and try again.";
    grade = "C";   color = "#d97706";   /* orange */

  } else {
    emoji = "💪";  title = "Don't Give Up!"; msg = "Practice makes perfect!";
    grade = "D";   color = "#e24b4a";   /* red */
  }

  /* Fill result page elements */
  get("result-icon").textContent  = emoji;
  get("result-title").textContent = title;
  get("result-msg").textContent   = msg;
  get("score-num").textContent    = score;
  get("score-total").textContent  = total;
  get("score-pct").textContent    = percent;

  get("d-name").textContent  = user.name;
  get("d-email").textContent = user.email;
  get("d-phone").textContent = user.phone;
  get("d-topic").textContent = ALL_TOPICS[pickedTopic].name;

  /* Grade badge — background is a light tint of the grade color */
  get("d-grade").innerHTML =
    '<span class="grade-badge" style="background:' + color + '22; color:' + color + ';">' +
    'Grade ' + grade +
    '</span>';

  showPage("page-result");
}


/* ─────────────────────────────────────────────────
   12. RESULT PAGE BUTTONS
───────────────────────────────────────────────── */

/* Retake — restart same topic from question 1 */
function retakeQuiz() {
  currentQ = 0;
  score    = 0;
  showPage("page-quiz");
  renderQuestion();
}

/* Change Topic — go back to the registration page */
function changeTopic() {
  showPage("page-register");
}
