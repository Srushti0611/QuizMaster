
function Sections({
  onStart,
  currentSectionIndex = 0,
  sectionResults = []
}) {
  const sections = [
    "JavaScript",
    "React.js",
    "HTML & CSS",
    "SQL"
  ];

  return (
    <div className="exam-container">
      <header className="exam-header">
        <h2>QuizMaster</h2>
        <span>Online Assessment</span>
      </header>

      <main className="exam-content">
        <h1>Select Your Assessment</h1>

        <p className="exam-subtitle">
          Choose any section and start your assessment.
        </p>

        <div className="exam-list">
          {sections.map((section, index) => {
            const completed = sectionResults.some(
              (result) => result.section === section
            );

            return (
              <div className="exam-row" key={section}>
                <div className="section-info">
                  <h3>
                    {String(index + 1).padStart(2, "0")}. {section}
                  </h3>

                  <p>15 Questions · 5 Minutes</p>

                  {completed && (
                    <span className="section-status completed">
                      Completed
                    </span>
                  )}
                </div>

                <button
                  className="section-btn"
                  disabled={completed}
                  onClick={() =>
                    onStart({
                      id: index + 1,
                      title: section
                    })
                  }
                >
                  {completed ? "Completed" : "Start Test"}
                </button>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}

export default Sections;