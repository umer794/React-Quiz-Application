import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import "./App.css";

const questions = [
  {
    question: "What is the capital of Australia?",
    options: ["Sydney", "Canberra", "Melbourne", "Perth"],
    answer: "Canberra",
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Mars", "Venus", "Jupiter", "Saturn"],
    answer: "Mars",
  },
  {
    question: "Who developed the theory of relativity?",
    options: ["Isaac Newton", "Albert Einstein", "Nikola Tesla", "Galileo"],
    answer: "Albert Einstein",
  },
  {
    question: "Which is the largest ocean on Earth?",
    options: ["Atlantic", "Indian", "Pacific", "Arctic"],
    answer: "Pacific",
  },
  {
    question: "What is the hardest natural substance?",
    options: ["Gold", "Iron", "Diamond", "Quartz"],
    answer: "Diamond",
  },
  {
    question: "Which gas do plants absorb during photosynthesis?",
    options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
    answer: "Carbon Dioxide",
  },
  {
    question: "Who was the first man to step on the moon?",
    options: ["Neil Armstrong", "Buzz Aldrin", "Yuri Gagarin", "Michael Collins"],
    answer: "Neil Armstrong",
  },
  {
    question: "Which country invented tea?",
    options: ["India", "China", "Japan", "England"],
    answer: "China",
  },
  {
    question: "What is the largest mammal?",
    options: ["Elephant", "Blue Whale", "Giraffe", "Shark"],
    answer: "Blue Whale",
  },
  {
    question: "Which element has the chemical symbol O?",
    options: ["Gold", "Oxygen", "Osmium", "Oxide"],
    answer: "Oxygen",
  },
];

export default function App() {
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(120);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    let timer;
    if (quizStarted && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    } else if (timeLeft === 0) {
      handleSubmit();
    }
    return () => clearInterval(timer);
  }, [quizStarted, timeLeft]);

  const handleAnswer = () => {
    if (selected === questions[currentQ].answer) {
      setScore(score + 1);
    }
    setSelected(null);
    if (currentQ + 1 < questions.length) {
      setCurrentQ(currentQ + 1);
    } else {
      handleSubmit();
    }
  };

  const handleSubmit = () => {
    setQuizStarted(false);
    Swal.fire({
      title: "Quiz Completed!",
      text: `Your Score: ${score} / ${questions.length}`,
      icon: "success",
      confirmButtonText: "Retry",
      showCancelButton: true,
      cancelButtonText: "Exit",
    }).then((result) => {
      if (result.isConfirmed) {
        restartQuiz();
      }
    });
  };

  const restartQuiz = () => {
    setScore(0);
    setCurrentQ(0);
    setTimeLeft(120);
    setQuizStarted(true);
  };

  return (
    <div className="app">
      {!quizStarted ? (
        <div className="start-screen">
          <h1>General Knowledge Quiz</h1>
          <button onClick={() => setQuizStarted(true)}>Start Quiz</button>
        </div>
      ) : (
        <div className="quiz">
          <div className="header">
            <p>Time Left: {timeLeft}s</p>
            <div className="progress">
              <div
                className="progress-bar"
                style={{ width: `${((currentQ + 1) / questions.length) * 100}%` }}
              ></div>
            </div>
          </div>

          <h2>{questions[currentQ].question}</h2>
          <div className="options">
            {questions[currentQ].options.map((opt, idx) => (
              <button
                key={idx}
                className={selected === opt ? "selected" : ""}
                onClick={() => setSelected(opt)}
              >
                {opt}
              </button>
            ))}
          </div>

          <div className="actions">
            <button
              onClick={handleAnswer}
              disabled={selected === null}
            >
              Next
            </button>
            <button onClick={handleSubmit}>Submit</button>
          </div>
        </div>
      )}
    </div>
  );
}


