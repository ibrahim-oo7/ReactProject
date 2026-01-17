import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import "./style.css";

const QuizPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const questions = useSelector(state => state.quiz.questions);
  const currentQuestionIndex = useSelector(state => state.quiz.currentQuestionIndex);

  const question = questions[currentQuestionIndex];

  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);

  const answer = (option) => {
    if(answered) return;
    setSelected(option);
  };

  const viewAnswer = () => {
    if(!selected) return;
    setAnswered(true);
    setShowFeedback(true);
    dispatch({ type: "ANSWER_QUESTION", payload: selected });
  };

  const next = () => {
    setSelected(null);
    setAnswered(false);
    setShowFeedback(false);

    const isLastQuestion = currentQuestionIndex + 1 === questions.length;
    dispatch({ type: "NEXT_QUESTION" });

    if(isLastQuestion){
      navigate("/result");
    }
  };

  const isLastQuestion = currentQuestionIndex + 1 === questions.length;
  const progressPercentage = Math.round(((currentQuestionIndex + (answered ? 1 : 0)) / questions.length) * 100);

  return (
    <>
    <Header/>
    <div className="quiz-page">
      <div className="quiz-card">
        <h1 className="quiz-title">React Quiz</h1>
        <p className="quiz-question-count">
          Question {currentQuestionIndex + 1} of {questions.length}
        </p>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progressPercentage}%` }}></div>
        </div>
        <h3 className="quiz-question">{question.question}</h3>
        <div className="options">
          {question.options.map((opt, i) => (
            <label key={i} className={`option ${selected===opt ? "selected":""}`}>
              <input type="checkbox" checked={selected===opt} disabled={answered} onChange={()=>answer(opt)} />
              {opt}
            </label>
          ))}
        </div>
        {!answered && <button className="btn primary" onClick={viewAnswer} disabled={!selected}>View Answer</button>}
        {showFeedback && (
          <div className="feedback">
            <p className={selected===question.correctAnswer ? "success":"fail"}>
              {selected===question.correctAnswer ? "Correct Answer":"Wrong Answer"}
            </p>
            <button className="btn secondary" onClick={next}>
              {isLastQuestion ? "View Result":"Next Question"}
            </button>
          </div>
        )}
      </div>
    </div></>
  );
};

export default QuizPage;
