"use strict";

// answer は choices の中の正解の位置(0から数える)
const questions = [
  {
    text: "北半球で、1年のうち昼の時間がもっとも短くなる日を何という?",
    choices: ["春分", "夏至", "秋分", "冬至"],
    answer: 3,
    explanation: "冬至は毎年12月22日ごろで、かぼちゃを食べたりゆず湯に入ったりする風習があります。",
  },
  {
    text: "富士山の山頂でお湯を沸かすと、沸騰する温度は平地と比べてどうなる?",
    choices: ["高くなる", "低くなる", "変わらない", "沸騰しなくなる"],
    answer: 1,
    explanation: "標高が高いほど気圧が下がり、水は低い温度で沸騰します。富士山頂ではおよそ88℃です。",
  },
  {
    text: "十二支で「午(うま)」の次にくるのはどれ?",
    choices: ["未(ひつじ)", "申(さる)", "巳(へび)", "酉(とり)"],
    answer: 0,
    explanation: "「子・丑・寅・卯・辰・巳・午・未・申・酉・戌・亥」の順番です。",
  },
  {
    text: "日本の標準時の基準となる東経135度の線が通っている市はどこ?",
    choices: ["金沢市", "名古屋市", "明石市", "広島市"],
    answer: 2,
    explanation: "兵庫県明石市は「子午線のまち」として知られています。",
  },
  {
    text: "五角形の内角をすべて足すと何度になる?",
    choices: ["360度", "540度", "720度", "900度"],
    answer: 1,
    explanation: "五角形は3つの三角形に分けられるので、180度×3で540度です。",
  },
];

const quizEl = document.getElementById("quiz");
const progressEl = document.getElementById("progress");
const questionEl = document.getElementById("question");
const choicesEl = document.getElementById("choices");
const feedbackEl = document.getElementById("feedback");
const nextButton = document.getElementById("next");
const resultEl = document.getElementById("result");
const scoreEl = document.getElementById("score");
const restartButton = document.getElementById("restart");

let currentIndex = 0;
let correctCount = 0;

function showQuestion() {
  const question = questions[currentIndex];

  progressEl.textContent = `第${currentIndex + 1}問 / 全${questions.length}問`;
  questionEl.textContent = question.text;
  feedbackEl.replaceChildren();
  nextButton.hidden = true;

  const buttons = question.choices.map((choice, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice";
    button.textContent = choice;
    button.addEventListener("click", () => answerQuestion(index));
    return button;
  });
  choicesEl.replaceChildren(...buttons);
}

function answerQuestion(selectedIndex) {
  const question = questions[currentIndex];
  const isCorrect = selectedIndex === question.answer;
  if (isCorrect) {
    correctCount++;
  }

  const buttons = [...choicesEl.children];
  buttons.forEach((button) => {
    button.disabled = true;
  });
  buttons[question.answer].classList.add("correct");
  if (!isCorrect) {
    buttons[selectedIndex].classList.add("incorrect");
  }

  const verdict = document.createElement("p");
  verdict.className = `verdict ${isCorrect ? "correct" : "incorrect"}`;
  verdict.textContent = isCorrect
    ? "○ 正解!"
    : `× 不正解… 正解は「${question.choices[question.answer]}」`;

  const explanation = document.createElement("p");
  explanation.textContent = question.explanation;
  feedbackEl.replaceChildren(verdict, explanation);

  const isLast = currentIndex === questions.length - 1;
  nextButton.textContent = isLast ? "結果を見る" : "次の問題へ";
  nextButton.hidden = false;
  nextButton.focus();
}

function goNext() {
  currentIndex++;
  if (currentIndex < questions.length) {
    showQuestion();
    questionEl.focus();
  } else {
    showResult();
  }
}

function showResult() {
  quizEl.hidden = true;
  resultEl.hidden = false;
  scoreEl.textContent = `${questions.length}問中${correctCount}問正解`;
  scoreEl.focus();
}

function restart() {
  currentIndex = 0;
  correctCount = 0;
  resultEl.hidden = true;
  quizEl.hidden = false;
  showQuestion();
  questionEl.focus();
}

nextButton.addEventListener("click", goNext);
restartButton.addEventListener("click", restart);
showQuestion();
