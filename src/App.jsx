
import { useState } from "react";
import Sections from "./components/Sections";
import Exam from "./components/Exam";
import "./App.css";

const sections = [
  "JavaScript",
  "React.js",
  "HTML & CSS",
  "SQL"
];

function App() {
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [selectedSection, setSelectedSection] = useState(null);
  const [score, setScore] = useState(null);
  const [sectionResults, setSectionResults] = useState([]);
  const [showFinalResults, setShowFinalResults] = useState(false);

  function handleComplete(finalScore) {
    setScore(finalScore);

    setSectionResults((previousResults) => [
      ...previousResults,
      {
        section: selectedSection.title,
        score: finalScore
      }
    ]);
  }

  function handleNextSection() {
    setCurrentSectionIndex((previousIndex) => previousIndex + 1);
    setSelectedSection(null);
    setScore(null);
  }

  function handleRestart() {
    setCurrentSectionIndex(0);
    setSelectedSection(null);
    setScore(null);
    setSectionResults([]);
    setShowFinalResults(false);
  }

  const isLastSection =
    currentSectionIndex === sections.length - 1;

  const totalScore = sectionResults.reduce(
    (total, result) => total + result.score,
    0
  );

  const totalQuestions = sections.length * 15;

  const percentage = (
    (totalScore / totalQuestions) * 100
  ).toFixed(2);

  return (
    <>
      {showFinalResults ? (
        <div className="exam-container">
          <header className="exam-header">
            <h2>QuizMaster</h2>
            <span>Final Assessment Result</span>
          </header>

          <main className="exam-content">
            <h1>Assessment Completed!</h1>

            <p className="exam-subtitle">
              You have completed all four sections.
            </p>

            <div className="exam-question-box">
              <h2>Overall Performance</h2>

              <h1>
                {totalScore} / {totalQuestions}
              </h1>

              <h3>
                Overall Percentage: {percentage}%
              </h3>

              <p>Here is your section-wise performance.</p>

              <div style={{ marginTop: "25px" }}>
                {sectionResults.map((result) => (
                  <div
                    key={result.section}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      padding: "15px 0",
                      borderBottom: "1px solid #e2e8f0"
                    }}
                  >
                    <strong>{result.section}</strong>
                    <span>{result.score} / 15</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              style={{ marginTop: "25px" }}
              onClick={handleRestart}
            >
              Restart Assessment
            </button>
          </main>
        </div>
      ) : !selectedSection ? (
        <Sections
          onStart={setSelectedSection}
          currentSectionIndex={currentSectionIndex}
          sectionResults={sectionResults}
        />
      ) : score !== null ? (
        <div className="exam-container">
          <header className="exam-header">
            <h2>QuizMaster</h2>
            <span>Assessment Result</span>
          </header>

          <main className="exam-content">
            <h1>Test Completed!</h1>

            <p className="exam-subtitle">
              {selectedSection.title} Assessment
            </p>

            <div className="exam-question-box">
              <h2>Your Score: {score} / 15</h2>

              <h3>
                Percentage: {((score / 15) * 100).toFixed(2)}%
              </h3>
            </div>

            {isLastSection ? (
              <button
                style={{ marginTop: "25px" }}
                onClick={() => setShowFinalResults(true)}
              >
                View Final Results
              </button>
            ) : (
              <button
                style={{ marginTop: "25px" }}
                onClick={handleNextSection}
              >
                Next Section
              </button>
            )}
          </main>
        </div>
      ) : (
        <Exam
          key={selectedSection.title}
          section={selectedSection}
          onComplete={handleComplete}
        />
      )}
    </>
  );
}
export default App;