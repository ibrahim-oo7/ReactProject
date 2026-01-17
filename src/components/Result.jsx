import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import "./style.css";

const ResultPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { finished, lastResult,questions } = useSelector((state) => ({
    // questions: state.questions,
    // finished: state.finished,
    // lastResult: state.lastResult,

  questions: state.quiz.questions,
  finished: state.quiz.finished,
  lastResult: state.quiz.lastResult,
  }));

  useEffect(() => {
    if (!finished) {
      navigate("/");
    }
  }, [finished, navigate]);

 if (!finished) return null;

  return (
    <>
    <Header/>
    <div className="quiz-container">
      <div className="result-card">
        <h1 className="result-title">Quiz Result</h1>

        <h2 className={lastResult.success ? "result-success" : "result-fail"}>
          {lastResult.success ? "SUCCESS" : "FAILED"}
        </h2>

        <div className="result-info">
          <p>
            <strong>Score:</strong> {lastResult.score} / { questions.length}
          </p>
          <p>
            <strong>Percentage:</strong> {lastResult.percentage}%
          </p>
          <p>
            <strong>Passing score:</strong> 80%
          </p>
        </div>

        {lastResult.success && (
          <div className="result-buttons">
            <button
              className="btn primary"
              onClick={() => navigate("/")}
            >
              Home
            </button>
            <button
              className="btn secondary"
              onClick={() => navigate("/allCourses")}
            >
              View Courses
            </button>
          </div>
        )}

        {!lastResult.success && (
          <div className="result-buttons">
            <button
              className="btn primary"
              onClick={() => {
                dispatch({ type: "REPLAY_QUIZ" });
                navigate("/quiz");
              }}
            >
              Replay Quiz
            </button>

            <button className="btn secondary" onClick={() => navigate("/course")}>
              Back to Course
            </button>
          </div>
        )}
      </div>
    </div></>
  );
};

export default ResultPage;
