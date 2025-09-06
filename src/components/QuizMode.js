import React, { useState, useEffect, useMemo, useRef } from 'react';
import './QuizMode.css';

// Function to shuffle an array
const shuffleArray = (array) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

const playSound = (soundFile) => {
  const audio = new Audio(soundFile);
  audio.play();
};

const QuizMode = ({ deck, onExit }) => {
  const [showResults, setShowResults] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const QUESTION_TIME = deck.multipleChoiceQuizTimer || 5;
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);
  const [remainingMs, setRemainingMs] = useState(QUESTION_TIME * 1000);
  const timerRef = useRef(null);
  const deadlineRef = useRef(0);

  const questions = useMemo(() => {
    const shuffledCards = shuffleArray(deck.cards);
    const selectedCards = shuffledCards.slice(0, 10);

    return selectedCards.map(card => {
      const incorrectAnswers = shuffleArray(deck.cards.filter(c => c.id !== card.id))
        .slice(0, 3)
        .map(c => c.meaning);
      const options = shuffleArray([card.meaning, ...incorrectAnswers]);
      return { ...card, options };
    });
  }, [deck]);

  const currentQuestion = questions[currentQuestionIndex];

  useEffect(() => {
    deadlineRef.current = Date.now() + QUESTION_TIME * 1000;
    setTimeLeft(QUESTION_TIME);
    setRemainingMs(QUESTION_TIME * 1000);

    clearInterval(timerRef.current);
    if (isAnswered) return;

    timerRef.current = setInterval(() => {
      const ms = Math.max(0, deadlineRef.current - Date.now());
      setRemainingMs(ms);
      setTimeLeft(Math.ceil(ms / 1000));
      if (ms === 0) {
        clearInterval(timerRef.current);
        if (!isAnswered) {
          handleAnswer(null);
        }
      }
    }, 100);

    return () => clearInterval(timerRef.current);
  }, [currentQuestionIndex, isAnswered]);

  const handleAnswer = (meaning) => {
    if (isAnswered) return;

    clearInterval(timerRef.current);
    setIsAnswered(true);
    setSelectedAnswer(meaning);

    if (meaning === currentQuestion.meaning) {
      setScore(score + 1);
      playSound('/positive.mp3');
    } else {
      playSound('/negative.mp3');
    }

    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setIsAnswered(false);
        setSelectedAnswer(null);
      } else {
        setShowResults(true);
      }
    }, 2000);
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setTimeLeft(QUESTION_TIME);
    setRemainingMs(QUESTION_TIME * 1000);
    setShowResults(false);
  };

  if (showResults) {
    return (
      <div className="quiz-results">
        <h2>Quiz Complete!</h2>
        <div className="score-display">
          <span className="score">{score}</span>
          <span className="total">/ {questions.length}</span>
        </div>
        <p>You got {Math.round((score / questions.length) * 100)}% correct!</p>
        <div className="quiz-actions">
          <button onClick={onExit} className="btn btn-outline">Back to Deck</button>
          <button onClick={restartQuiz} className="btn btn-primary">Try Again</button>
        </div>
      </div>
    );
  }

  if (!currentQuestion) {
    return <div className="loading">Loading quiz...</div>;
  }

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <div className="quiz-info">
          <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
          <span>Score: {score}</span>
        </div>
      </div>
      <div className="quiz-timer">
        <div className="digital-timer">{timeLeft}</div>
      </div>

      <div className="question-container">
        <h2>{currentQuestion.word}</h2>
        {currentQuestion.pronunciation && (
          <p className="pronunciation">{currentQuestion.pronunciation}</p>
        )}
      </div>

      <div className="options-container" key={currentQuestion.id}>
        {currentQuestion.options.map((option, index) => {
          let buttonClass = '';
          if (isAnswered) {
            if (option === currentQuestion.meaning) {
              buttonClass += ' correct';
            } else if (option === selectedAnswer) {
              buttonClass += ' incorrect';
            }
          }
          return (
            <button
              key={`${currentQuestion.id}-${index}`}
              className={`quiz-option${buttonClass}`}
              onClick={() => handleAnswer(option)}
              disabled={isAnswered}
            >
              <span className="option-letter">{String.fromCharCode(65 + index)}</span>
              <span className="option-text">{option}</span>
              {isAnswered && option === currentQuestion.meaning && (
                <span className="feedback-icon">✓</span>
              )}
              {isAnswered && option === selectedAnswer && option !== currentQuestion.meaning && (
                <span className="feedback-icon">✕</span>
              )}
            </button>
          );
        })}
      </div>

    </div>
  );
};

export default QuizMode;