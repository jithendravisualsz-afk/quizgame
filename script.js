const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

// const quizQuestions = [
//   {
//     question: "What is the capital of France?",
//     answers: [
//       { text: "London", correct: false },
//       { text: "Berlin", correct: false },
//       { text: "Paris", correct: true },
//       { text: "Madrid", correct: false },
//     ],
//   },
//   {
//     question: "Which planet is known as the Red Planet?",
//     answers: [
//       { text: "Venus", correct: false },
//       { text: "Mars", correct: true },
//       { text: "Jupiter", correct: false },
//       { text: "Saturn", correct: false },
//     ],
//   },
//   {
//     question: "What is the largest ocean on Earth?",
//     answers: [
//       { text: "Atlantic Ocean", correct: false },
//       { text: "Indian Ocean", correct: false },
//       { text: "Arctic Ocean", correct: false },
//       { text: "Pacific Ocean", correct: true },
//     ],
//   },
//   {
//     question: "Which of these is NOT a programming language?",
//     answers: [
//       { text: "Java", correct: false },
//       { text: "Python", correct: false },
//       { text: "Banana", correct: true },
//       { text: "JavaScript", correct: false },
//     ],
//   },
//   {
//     question: "What is the chemical symbol for gold?",
//     answers: [
//       { text: "Go", correct: false },
//       { text: "Gd", correct: false },
//       { text: "Au", correct: true },
//       { text: "Ag", correct: false },
//     ],
//   },
// ];

const quizQuestions = [
  {
    question: "Which organ in the human body can regenerate itself?",
    answers: [
       { text: "Heart", correct: false },
      { text: "Kidney", correct: false },
     { text: "Liver", correct: true },
     { text: "Lungs", correct: false },
    ],
  },
  {
  question: "Which planet has a day longer than its year?",
  answers: [
    { text: "Mars", correct: false },
    { text: "Venus", correct: true },
    { text: "Jupiter", correct: false },
    { text: "Mercury", correct: false },
  ],
},
  {
    question: "I’m tall when I’m young and short when I’m old. What am I?",
    answers: [
      { text: "Tree", correct: false },
      { text: "Building", correct: false },
      { text: "Candle", correct: true },
      { text: "Mountain", correct: false },
    ],
  },
  {
    question: "What gets wetter the more it dries?",
    answers: [
      { text: "Sponge", correct: false },
      { text: "River", correct: false },
      { text: "Soap", correct: false },
      { text: "Towel", correct: true },
    ],
  },
  {
    question: "I have branches, but no fruit, trunk, or leaves. What am I?",
    answers: [
      { text: "Mountain", correct: false },
      { text: "River", correct: false },
      { text: "Bank", correct: true },
      { text: "Library", correct: false },
    ],
  },
  {
    question: "A man buys a horse for ₹60. Sells it for ₹70. Buys it again for ₹80. Sells it finally for ₹90. How much profit did he make?",
    answers: [
      { text: "₹10", correct: false },
      { text: "₹20", correct: true },
      { text: "₹30", correct: false },
      { text: "₹40", correct: false },
    ],
  },
  {
  question: "What comes next in the sequence: 2, 6, 12, 20, 30, ___ ?",
  answers: [
    { text: "36", correct: false },
    { text: "42", correct: true },
    { text: "48", correct: false },
    { text: "40", correct: false },
  ],
},
  {
    question: "Which animal can sleep with one eye open?",
    answers: [
      { text: "Dog", correct: false },
      { text: "Dolphin", correct: true },
      { text: "Cat", correct: false },
      { text: "Eagle", correct: false },
    ],
  },
  {
    question: "What is the only food that never spoils?",
    answers: [
      { text: "Salt", correct: false },
      { text: "Rice", correct: false },
      { text: "Sugar", correct: false },
      { text: "Honey", correct: true },
    ],
  },
  {
    question: "Which creature has three hearts?",
    answers: [
      { text: "Snake", correct: false },
      { text: "Fish", correct: false },
      { text: "Octopus", correct: true },
      { text: "Dolphin", correct: false },
    ],
  },
];

// quiz vars
let currqueindx=0;
let score=0;
let answersdisabled=false;

totalQuestionsSpan.textContent= quizQuestions.length;
maxScoreSpan.textContent=quizQuestions.length;


//event listeners

startButton.addEventListener('click',startQuiz);
restartButton.addEventListener('click',restartQuiz);

function startQuiz(){
    // console.log(`Quiz started`);
    currqueindx=0;
    scoreSpan.textContent=0;

    startScreen.classList.remove("active");
    quizScreen.classList.add("active");

    showQuestion()
}

function showQuestion(){
    //reset the state of answer
    answersdisabled=false

    const currquestion=quizQuestions[currqueindx];

    currentQuestionSpan.textContent=currqueindx+1

    const progresspercent=(currqueindx/quizQuestions.length)*100;
    progressBar.style.width=progresspercent+"%";

    questionText.textContent=currquestion.question;

    //imp
    answersContainer.innerHTML="";
    currquestion.answers.forEach(answer=>{
        const button=document.createElement("button")
        button.textContent=answer.text
        button.classList.add("answer-btn");

        //dataset is prop of button element to store custom data
        button.dataset.correct=answer.correct
        button.addEventListener('click',selectAnswer)

        answersContainer.appendChild(button);
    })


}

function selectAnswer(event){
    if(answersdisabled)
        return;

    answersdisabled=true;

    const selectedButton=event.target;
    const isCorrect=selectedButton.dataset.correct === "true";

    Array.from(answersContainer.children).forEach(button =>{
        if(button.dataset.correct==="true"){
            button.classList.add("correct");
        }else if(button === selectedButton){
            button.classList.add("incorrect");
        }
    });

    if(isCorrect){
        score++;
        scoreSpan.textContent=score;
    }

    setTimeout(()=>{
        currqueindx++;

        if(currqueindx<quizQuestions.length){
            showQuestion();
        }else{
            showResults();
        }
    },500)
}

function showResults(){
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active")

    finalScoreSpan.textContent=score;

    const percentage= (score/quizQuestions.length)*100;

    if(percentage === 100){
        resultMessage.textContent="Flawless Victory! All answers correct!";
    }else if(percentage>=80){
        resultMessage.textContent="Impressive score! You’re almost perfect!"
    }else if(percentage>=60){
        resultMessage.textContent="Decent score! Improve a little more!"
    }
    else if(percentage>=40){
        resultMessage.textContent="It’s okay! Give it another shot."
    }else{
        resultMessage.textContent="It's Okay to lose but not to keep losing.."
    }
    
    
}

function restartQuiz(){
    resultScreen.classList.remove("active");

    startQuiz();
}