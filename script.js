const questions = [
  {question:"1) What is the largest planet in our solar system?", options:["Earth","Jupiter","Saturn","Mars"], answer:"Jupiter"},
  {question:"2) Who wrote the national anthem of India?", options:["Mahatma Gandhi","Bankim Chandra Chatterjee","Rabindranath Tagore","Jawaharlal Nehru"], answer:"Rabindranath Tagore"},
  {question:"3) What is the capital city of Japan?", options:["Kyoto","Beijing","Tokyo","Seoul"], answer:"Tokyo"},
  {question:"4) Which animal is known as the 'Ship of the Desert'?", options:["Horse","Camel","Elephant","Donkey"], answer:"Camel"},
  {question:"5) How many continents are there in the world?", options:["5","6","7","8"], answer:"7"},
  {question:"6) Which gas do plants take in during photosynthesis?", options:["Carbon dioxide","Oxygen","Nitrogen","Hydrogen"], answer:"Carbon dioxide"},
  {question:"7) Who was the first person to walk on the moon?", options:["Yuri Gagarin","Neil Armstrong","Buzz Aldrin","Michael Collins"], answer:"Neil Armstrong"},
  {question:"8) Which country is called the 'Land of the Rising Sun'?", options:["India","Japan","China","Thailand"], answer:"Japan"},
  {question:"9) What is the smallest bone in the human body?", options:["Stapes","Fibula","Radius","Ulna"], answer:"Stapes"},
  {question:"10) Which is the longest river in the world?", options:["Amazon River","Nile River","Mississippi River","Yangtze River"], answer:"Nile River"},
  {question:"11) Who is known as the Father of the Nation of India?", options:["Subhas Chandra Bose","Mahatma Gandhi","Jawaharlal Nehru","Sardar Patel"], answer:"Mahatma Gandhi"},
  {question:"12) What is the fastest land animal?", options:["Lion","Cheetah","Tiger","Horse"], answer:"Cheetah"},
  {question:"13) Which planet is known as the Red Planet?", options:["Earth","Mars","Venus","Mercury"], answer:"Mars"},
  {question:"14) How many colors are there in a rainbow?", options:["5","6","7","8"], answer:"7"},
  {question:"15) Who invented the telephone?", options:["Thomas Edison","Alexander Graham Bell","Albert Einstein","Isaac Newton"], answer:"Alexander Graham Bell"},
  {question:"16) What is the national flower of India?", options:["Rose","Sunflower","Lotus","Lily"], answer:"Lotus"},
  {question:"17) Which organ purifies our blood?", options:["Heart","Liver","Kidney","Lungs"], answer:"Kidney"},
  {question:"18) In which direction does the sun rise?", options:["North","South","East","West"], answer:"East"},
  {question:"19) What is H2O commonly known as?", options:["Hydrogen","Oxygen","Water","Salt"], answer:"Water"},
  {question:"20) Which festival is known as the Festival of Lights?", options:["Holi","Diwali","Eid","Christmas"], answer:"Diwali"},
  {question:"21) What is the capital city of France?", options:["London","Paris","Berlin","Rome"], answer:"Paris"},
  {question:"22) Which ocean is the largest in the world?", options:["Indian Ocean","Atlantic Ocean","Arctic Ocean","Pacific Ocean"], answer:"Pacific Ocean"},
  {question:"23) Who discovered gravity?", options:["Albert Einstein","Isaac Newton","Galileo Galilei","Nikola Tesla"], answer:"Isaac Newton"},
  {question:"24) What do bees produce?", options:["Silk","Milk","Honey","Wax"], answer:"Honey"},
  {question:"25) Which bird is known for its beautiful tail feathers?", options:["Swan","Peacock","Parrot","Eagle"], answer:"Peacock"},
  {question:"26) Which country is famous for the Great Wall?", options:["Japan","China","India","Egypt"], answer:"China"},
  {question:"27) What is the main gas found in the air we breathe?", options:["Carbon dioxide","Oxygen","Nitrogen","Hydrogen"], answer:"Nitrogen"},
  {question:"28) Which is the hardest natural substance on Earth?", options:["Gold","Iron","Diamond","Platinum"], answer:"Diamond"},
  {question:"29) What is the name of the largest ocean animal?", options:["Shark","Blue Whale","Octopus","Dolphin"], answer:"Blue Whale"},
  {question:"30) What is the national game of India?", options:["Cricket","Hockey","Football","Kabaddi"], answer:"Hockey"}
];

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultBox = document.getElementById("result-box");
const quizBox = document.getElementById("quiz-box");
const scoreEl = document.getElementById("score");
const restartBtn = document.getElementById("restart-btn");
const heartContainer = document.getElementById("heart-container");

let current = 0, score = 0;

function showQuestion() {
  const q = questions[current];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.classList.add("option");
    btn.onclick = () => checkAnswer(btn, q.answer);
    optionsEl.appendChild(btn);
  });
}

function checkAnswer(selected, correct) {
  const options = document.querySelectorAll(".option");
  options.forEach(btn => {
    btn.disabled = true;
    if (btn.textContent === correct) btn.classList.add("correct");
  });

  if (selected.textContent === correct) {
    score++;
    createHearts();
  } else selected.classList.add("wrong");
}

nextBtn.addEventListener("click", () => {
  current++;
  if (current < questions.length) showQuestion();
  else {
    quizBox.classList.add("hidden");
    resultBox.classList.remove("hidden");
    scoreEl.textContent = `${score} / ${questions.length}`;
  }
});

restartBtn.addEventListener("click", () => {
  current = 0; score = 0;
  resultBox.classList.add("hidden");
  quizBox.classList.remove("hidden");
  showQuestion();
});

function createHearts() {
  for (let i = 0; i < 5; i++) {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.style.left = Math.random() * 90 + "vw";
    heart.style.animationDuration = 1.5 + Math.random() * 1 + "s";
    heartContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 2000);
  }
}

showQuestion();






