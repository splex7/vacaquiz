import React, { useState, useEffect, useMemo, useRef } from 'react';
import './TypingQuizMode.css';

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

const TypingQuizMode = ({ deck, onExit }) => {
  const [showResults, setShowResults] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [typedAnswer, setTypedAnswer] = useState('');
  const [isAnswered, setIsAnswered] = useState(false);
  const [answerStatus, setAnswerStatus] = useState(''); // '', 'correct', 'incorrect'
  const QUESTION_TIME = deck.typingQuizTimer || -1;
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);
  const timerRef = useRef(null);
  const inputRef = useRef(null);

  const questions = useMemo(() => {
    const shuffledCards = shuffleArray(deck.cards);
    return shuffledCards.slice(0, 10);
  }, [deck]);

  const currentQuestion = questions[currentQuestionIndex];

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [currentQuestionIndex]);

  useEffect(() => {
    if (QUESTION_TIME === -1) return; // Don't start timer if unlimited

    const deadline = Date.now() + QUESTION_TIME * 1000;
    setTimeLeft(QUESTION_TIME);

    clearInterval(timerRef.current);
    if (isAnswered) return;

    timerRef.current = setInterval(() => {
      const remaining = Math.max(0, deadline - Date.now());
      setTimeLeft(Math.ceil(remaining / 1000));
      if (remaining === 0) {
        clearInterval(timerRef.current);
        if (!isAnswered) {
          handleAnswer(typedAnswer);
        }
      }
    }, 100);

    return () => clearInterval(timerRef.current);
  }, [currentQuestionIndex, isAnswered, QUESTION_TIME]);

  const handleAnswer = (answer) => {
    if (isAnswered) return;

    clearInterval(timerRef.current);
    setIsAnswered(true);

    if (answer.trim().toLowerCase() === currentQuestion.word.toLowerCase()) {
      setScore(score + 1);
      setAnswerStatus('correct');
      playSound('/positive.mp3');
    } else {
      setAnswerStatus('incorrect');
      playSound('/negative.mp3');
    }

    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setIsAnswered(false);
        setTypedAnswer('');
        setAnswerStatus('');
      } else {
        setShowResults(true);
      }
    }, 2000);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleAnswer(typedAnswer);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setTypedAnswer('');
    setIsAnswered(false);
    setAnswerStatus('');
    if (QUESTION_TIME !== -1) {
      setTimeLeft(QUESTION_TIME);
    }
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
        {QUESTION_TIME !== -1 && <div className="digital-timer">{timeLeft}</div>}
      </div>

      <div className="question-container">
        <h2>{currentQuestion.meaning}</h2>
      </div>

      <div className="typing-quiz-input-container">
        <input
          ref={inputRef}
          type="text"
          className={`typing-quiz-input ${answerStatus}`}
          value={typedAnswer}
          onChange={(e) => setTypedAnswer(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isAnswered}
          placeholder="Type the English word"
        />
        {isAnswered && answerStatus === 'incorrect' && (
          <div className="correct-answer-reveal">Correct answer: <strong>{currentQuestion.word}</strong></div>
        )}
      </div>
    </div>
  );
};

export default TypingQuizMode;
