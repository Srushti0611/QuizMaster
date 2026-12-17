
import { useState } from "react";

function Quiz({ onRestart }) {
  const questions = [
    {
      question: "What is JavaScript?",
      options: [
        "Programming Language",
        "Database",
        "Browser",
        "Operating System"
      ],
      answer: "Programming Language"
    },
    {
      question: "Which keyword declares a variable?",
      options: ["print", "let", "display", "echo"],
      answer: "let"
    },
    {
      question: "Which company developed React?",
      options: ["Google", "Microsoft", "Meta", "Amazon"],
      answer: "Meta"
    },
    {
      question: "Which HTML tag is used to create a hyperlink?",
      options: ["<link>", "<a>", "<href>", "<url>"],
      answer: "<a>"
    },
    {
      question: "Which CSS property changes text color?",
      options: ["font-size", "background", "color", "text-style"],
      answer: "color"
    },
    {
      question: "Which method adds an element to the end of an array?",
      options: ["pop()", "push()", "shift()", "slice()"],
      answer: "push()"
    },
    {
      question: "Which hook is used to manage state in React?",
      options: ["useEffect", "useState", "useRef", "useMemo"],
      answer: "useState"
    },
    {
      question: "Which symbol is used for strict equality in JavaScript?",
      options: ["=", "==", "===", "!="],
      answer: "==="
    },
    {
      question: "Which CSS property makes a flex container?",
      options: [
        "position: flex",
        "display: flex",
        "flex: display",
        "layout: flex"
      ],
      answer: "display: flex"
    },
    {
      question: "What does JSX stand for?",
      options: [
        "Java Syntax Extension",
        "JavaScript XML",
        "Java Source XML",
        "JSON XML"
      ],
      answer: "JavaScript XML"
    }
  ];

  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Handle answer selection
  function handleAnswer(questionIndex, option) {
    setSelectedAnswers({
      ...selectedAnswers,
      [questionIndex]: option
    });
  }

  // Calculate score
  function calculateScore() {
    let score = 0;

    questions.forEach((item, index) => {
      if (selectedAnswers[index] === item.answer) {
        score++;
      }
    });

    return score;
  }

  // Performance feedback
  function getResultMessage() {
    const percentage = (calculateScore() / questions.length) * 100;

    if (percentage === 100) {
      return "Excellent! You got all answers correct! 🏆";
    } else if (percentage >= 60) {
      return "Good job! Keep practicing! 👏";
    } else {
      return "Keep learning. You can do better! 💪";
    }
  }

  // Calculate progress
  const answeredCount = Object.keys(selectedAnswers).length;

  const progress = (answeredCount / questions.length) * 100;

  return (
    <div className="quiz-container">

      <h2>Quiz Questions</h2>

      {/* Question Counter */}
      <p>
        Questions Answered: {answeredCount} / {questions.length}
      </p>

      {/* Progress Bar */}
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Display Questions */}
      {questions.map((item, index) => (
        <div key={index}>

          <h3>
            {index + 1}. {item.question}
          </h3>

          {/* Display Options */}
          {item.options.map((option, i) => (
            <button
              key={i}
              onClick={() => handleAnswer(index, option)}
              disabled={submitted}
              style={{
                backgroundColor: submitted
                  ? option === item.answer
                    ? "lightgreen"
                    : selectedAnswers[index] === option
                      ? "salmon"
                      : "white"
                  : selectedAnswers[index] === option
                    ? "lightblue"
                    : "white"
              }}
            >
              {option}
            </button>
          ))}

        </div>
      ))}

      {/* Submit Button */}
      {!submitted && (
        <button
          className="main-btn"
          onClick={() => {
            const confirmSubmit = window.confirm(
              "Are you sure you want to submit the quiz?"
            );

            if (confirmSubmit) {
              setSubmitted(true);
            }
          }}
          disabled={answeredCount !== questions.length}
        >
          Submit Quiz
        </button>
      )}

      {/* Result Section */}
      {submitted && (
        <div className="result-container">

          <h2>Quiz Completed! 🎉</h2>

          <h3>
            Your Score: {calculateScore()} / {questions.length}
          </h3>

          <h3>
            Percentage: {Math.round(
              (calculateScore() / questions.length) * 100
            )}%
          </h3>

          <p>{getResultMessage()}</p>

          <button
            className="main-btn"
            onClick={onRestart}
          >
            Restart Quiz
          </button>

        </div>
      )}

    </div>
  );
}

export default Quiz;
