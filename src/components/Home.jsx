
function Home({ onStart }) {
  return (
    <div className="home-container">

      <div className="home-card">

        <div className="quiz-icon">📝</div>

        <h1>Welcome to QuizMaster</h1>

        <p>
          Test your knowledge, challenge yourself,
          and discover how much you know!
        </p>

        <div className="quiz-info">
          <div>
            <h3>3</h3>
            <span>Questions</span>
          </div>

          <div>
            <h3>Multiple</h3>
            <span>Choices</span>
          </div>

          <div>
            <h3>Fun</h3>
            <span>Learning</span>
          </div>
        </div>

        <button className="start-btn" onClick={onStart}>
          Start Quiz →
        </button>

      </div>

    </div>
  );
}

export default Home;
