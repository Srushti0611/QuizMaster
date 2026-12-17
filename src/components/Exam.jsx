import { useState, useEffect, useRef } from "react";

function Exam({ section, onBack, onComplete }) {
  const questionBank = {
    "JavaScript": [
      {
        question: "Which keyword is used to declare a variable?",
        options: ["var", "int", "string", "float"],
        answer: "var"
      },
      {
        question: "Which method converts JSON into a JavaScript object?",
        options: ["JSON.stringify()", "JSON.parse()", "JSON.convert()", "JSON.object()"],
        answer: "JSON.parse()"
      },
      {
        question: "Which symbol is used for strict equality?",
        options: ["=", "==", "===", "!="],
        answer: "==="
      },
      {
        question: "Which method adds an element to the end of an array?",
        options: ["pop()", "push()", "shift()", "unshift()"],
        answer: "push()"
      },
      {
        question: "Which method removes the last array element?",
        options: ["push()", "shift()", "pop()", "slice()"],
        answer: "pop()"
      },
      {
        question: "Which method creates a new array by transforming elements?",
        options: ["map()", "forEach()", "find()", "join()"],
        answer: "map()"
      },
      {
        question: "Which method returns elements that match a condition?",
        options: ["map()", "filter()", "reduce()", "sort()"],
        answer: "filter()"
      },
      {
        question: "Which keyword declares a block-scoped variable?",
        options: ["var", "let", "function", "class"],
        answer: "let"
      },
      {
        question: "Which function executes code after a specified delay?",
        options: ["setInterval()", "setTimeout()", "map()", "filter()"],
        answer: "setTimeout()"
      },
      {
        question: "Which operator checks both value and data type?",
        options: ["=", "==", "===", "+"],
        answer: "==="
      },
      {
        question: "Which method converts an array into a string?",
        options: ["join()", "push()", "pop()", "filter()"],
        answer: "join()"
      },
      {
        question: "Which keyword is used to define a function?",
        options: ["method", "function", "define", "func"],
        answer: "function"
      },
      {
        question: "Which method finds the first matching array element?",
        options: ["filter()", "find()", "map()", "reduce()"],
        answer: "find()"
      },
      {
        question: "Which statement is used to handle errors?",
        options: ["if-else", "try-catch", "for-loop", "switch"],
        answer: "try-catch"
      },
      {
        question: "Which method converts a JavaScript object into JSON?",
        options: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "JSON.object()"],
        answer: "JSON.stringify()"
      }
    ],

    "React.js": [
      {
        question: "Which library is used to build React applications?",
        options: ["Angular", "React", "Django", "Laravel"],
        answer: "React"
      },
      {
        question: "Which hook is used to manage state?",
        options: ["useEffect", "useState", "useRef", "useMemo"],
        answer: "useState"
      },
      {
    question: "What is JSX?",
    options: [
      "JavaScript XML",
      "Java Syntax Extension",
      "JSON XML",
      "JavaScript Extra"
    ],
    answer: "JavaScript XML"
  },
  {
    question: "Which method is used to render a React element?",
    options: ["ReactDOM.createRoot()", "renderHTML()", "createElement()", "show()"],
    answer: "ReactDOM.createRoot()"
  },
  {
    question: "What are props in React?",
    options: [
      "Internal state",
      "Data passed to components",
      "CSS properties",
      "Database values"
    ],
    answer: "Data passed to components"
  },
  {
    question: "Which hook is used for side effects?",
    options: ["useState", "useEffect", "useMemo", "useContext"],
    answer: "useEffect"
  },
  {
    question: "How do you create a component in React?",
    options: [
      "Using a function or class",
      "Using only HTML",
      "Using SQL",
      "Using CSS"
    ],
    answer: "Using a function or class"
  },
  {
    question: "Which prop is required when rendering lists?",
    options: ["id", "key", "class", "name"],
    answer: "key"
  },
  {
    question: "What is the default direction of data flow in React?",
    options: ["Child to parent", "Parent to child", "Both directions automatically", "No data flow"],
    answer: "Parent to child"
  },
  {
    question: "Which command creates a new Vite React project?",
    options: [
      "npm create vite@latest",
      "npm start react",
      "react new app",
      "npm install vite-react"
    ],
    answer: "npm create vite@latest"
  },
  {
    question: "What is the Virtual DOM?",
    options: [
      "A copy of the browser",
      "A lightweight representation of the DOM",
      "A database",
      "A CSS framework"
    ],
    answer: "A lightweight representation of the DOM"
  },
  {
    question: "How can a child component receive data from a parent?",
    options: ["Props", "SQL", "CSS", "HTML attributes only"],
    answer: "Props"
  },
  {
    question: "Which hook can access context values?",
    options: ["useState", "useEffect", "useContext", "useRef"],
    answer: "useContext"
  },
  {
    question: "What does useState return?",
    options: [
      "An object",
      "An array containing state and setter",
      "A string",
      "A boolean only"
    ],
    answer: "An array containing state and setter"
  },
  {
    question: "Why do we use conditional rendering?",
    options: [
      "To apply database queries",
      "To display UI based on conditions",
      "To create CSS files",
      "To install packages"
    ],
    answer: "To display UI based on conditions"
  }
],

    "HTML & CSS": [
      {
        question: "Which tag creates a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: "<a>"
      },
      {
        question: "Which CSS property changes text color?",
        options: ["font-size", "background", "color", "margin"],
        answer: "color"
      },
      {
    question: "Which tag is used for the largest heading?",
    options: ["<h6>", "<head>", "<h1>", "<heading>"],
    answer: "<h1>"
  },
  {
    question: "Which HTML tag inserts an image?",
    options: ["<picture>", "<img>", "<image>", "<src>"],
    answer: "<img>"
  },
  {
    question: "Which attribute provides alternative text for an image?",
    options: ["src", "href", "alt", "title"],
    answer: "alt"
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Creative Style Sheets",
      "Cascading Style Sheets",
      "Computer Style System",
      "Colorful Style Sheets"
    ],
    answer: "Cascading Style Sheets"
  },
  {
    question: "Which CSS property changes text color?",
    options: ["font-size", "background", "color", "margin"],
    answer: "color"
  },
  {
    question: "Which CSS property changes the background color?",
    options: ["background-color", "text-color", "font-color", "border"],
    answer: "background-color"
  },
  {
    question: "Which selector targets an element by its ID?",
    options: [".", "#", "*", "&"],
    answer: "#"
  },
  {
    question: "Which CSS property controls text size?",
    options: ["font-style", "font-size", "text-align", "font-weight"],
    answer: "font-size"
  },
  {
    question: "Which CSS layout system is one-dimensional?",
    options: ["Grid", "Flexbox", "Table", "Float"],
    answer: "Flexbox"
  },
  {
    question: "Which property adds space inside an element?",
    options: ["margin", "padding", "border", "outline"],
    answer: "padding"
  },
  {
    question: "Which property adds space outside an element?",
    options: ["padding", "margin", "width", "height"],
    answer: "margin"
  },
  {
    question: "Which HTML tag creates an unordered list?",
    options: ["<ol>", "<li>", "<ul>", "<list>"],
    answer: "<ul>"
  },
  {
    question: "Which CSS rule makes a layout responsive at different screen sizes?",
    options: [
      "@keyframes",
      "@media",
      "@import",
      "@font-face"
    ],
    answer: "@media"
  }
],

    "SQL": [
      {
        question: "Which SQL command retrieves records?",
        options: ["INSERT", "UPDATE", "SELECT", "DELETE"],
        answer: "SELECT"
      },
      {
        question: "Which SQL command removes a table?",
        options: ["DELETE", "DROP", "UPDATE", "SELECT"],
        answer: "DROP"
      },
      {
    question: "Which command inserts new records?",
    options: ["ADD", "INSERT INTO", "CREATE", "UPDATE"],
    answer: "INSERT INTO"
  },
  {
    question: "Which command modifies existing records?",
    options: ["SELECT", "UPDATE", "INSERT", "DROP"],
    answer: "UPDATE"
  },
  {
    question: "Which command deletes records from a table?",
    options: ["REMOVE", "DROP", "DELETE", "CLEAR"],
    answer: "DELETE"
  },
  {
    question: "Which clause filters records?",
    options: ["ORDER BY", "WHERE", "GROUP BY", "SELECT"],
    answer: "WHERE"
  },
  {
    question: "Which clause sorts query results?",
    options: ["SORT", "ORDER BY", "GROUP BY", "FILTER"],
    answer: "ORDER BY"
  },
  {
    question: "Which function counts rows?",
    options: ["SUM()", "AVG()", "COUNT()", "MAX()"],
    answer: "COUNT()"
  },
  {
    question: "Which function returns the largest value?",
    options: ["MIN()", "MAX()", "COUNT()", "AVG()"],
    answer: "MAX()"
  },
  {
    question: "Which keyword removes duplicate results?",
    options: ["UNIQUE", "DISTINCT", "DIFFERENT", "SINGLE"],
    answer: "DISTINCT"
  },
  {
    question: "Which clause groups rows with the same values?",
    options: ["WHERE", "ORDER BY", "GROUP BY", "LIMIT"],
    answer: "GROUP BY"
  },
  {
    question: "Which JOIN returns matching rows from both tables?",
    options: ["LEFT JOIN", "RIGHT JOIN", "INNER JOIN", "CROSS JOIN"],
    answer: "INNER JOIN"
  },
  {
    question: "Which key uniquely identifies each table record?",
    options: ["Foreign Key", "Primary Key", "Alternate Key", "Index"],
    answer: "Primary Key"
  },
  {
    question: "Which command creates a new table?",
    options: ["MAKE TABLE", "NEW TABLE", "CREATE TABLE", "INSERT TABLE"],
    answer: "CREATE TABLE"
  },
  {
    question: "Which constraint prevents NULL values?",
    options: ["UNIQUE", "DEFAULT", "NOT NULL", "CHECK"],
    answer: "NOT NULL"
  }
]
  };

  const questions = questionBank[section.title];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(300);
  const submitted = useRef(false);

  useEffect(() => {
    if (timeLeft <= 0) {
      onComplete(calculateScore());
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((previousTime) => previousTime - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  function calculateScore() {
    return questions.filter(
      (question, index) =>
        selectedAnswers[index] === question.answer
    ).length;
  }

  function handleSubmit() {
  const confirmed = window.confirm(
    "Are you sure you want to submit your test?"
  );

  if (confirmed && !submitted.current) {
    submitted.current = true;
    onComplete(calculateScore());
  }
}

  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
  }

  const question = questions[currentQuestion];

  return (
    <div className="exam-container">
      <header className="exam-header">
        <h2>QuizMaster</h2>
        <span>Online Assessment</span>
      </header>

      <main className="exam-content">
        <div className="exam-topbar">
          <div>
            <h1>{section.title}</h1>
            <p className="exam-subtitle">Assessment in progress</p>
          </div>

          <div className="exam-timer">
            Time Left: {formatTime(timeLeft)}
          </div>
        </div>

        <div className="exam-question-box">
          <p className="question-count">
            Question {currentQuestion + 1} of {questions.length}
          </p>

          <h2>{question.question}</h2>

          <div className="exam-options">
            {question.options.map((option) => (
              <label
                key={option}
                className={`exam-option ${
                  selectedAnswers[currentQuestion] === option
                    ? "selected"
                    : ""
                }`}
              >
                <input
                  type="radio"
                  name={`question-${currentQuestion}`}
                  checked={selectedAnswers[currentQuestion] === option}
                  onChange={() =>
                    setSelectedAnswers({
                      ...selectedAnswers,
                      [currentQuestion]: option
                    })
                  }
                />
                {option}
              </label>
            ))}
          </div>
        </div>

        <div className="exam-navigation">
          <button
            className="secondary-btn"
            disabled={currentQuestion === 0}
            onClick={() => setCurrentQuestion(currentQuestion - 1)}
          >
            Previous
          </button>

          {currentQuestion < questions.length - 1 ? (
            <button onClick={() => setCurrentQuestion(currentQuestion + 1)}>
              Next
            </button>
          ) : (
            <button onClick={handleSubmit}>
              Submit Test
            </button>
          )}
        </div>
      </main>
    </div>
  );
}

export default Exam;
