
import React, { useState } from 'react';
import './LearningMode.css';

const LearningMode = ({ deck }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isReversed, setIsReversed] = useState(false);

  const currentCard = deck.cards[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % deck.cards.length);
    }, 150); // Allow flip back animation to start
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex - 1 + deck.cards.length) % deck.cards.length);
    }, 150);
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handlePlaySound = (e) => {
    e.stopPropagation();
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(currentCard.word);
      if (deck.voice) {
        const voices = window.speechSynthesis.getVoices();
        const selectedVoice = voices.find(voice => voice.name === deck.voice);
        if (selectedVoice) {
          utterance.voice = selectedVoice;
        }
      }
      window.speechSynthesis.speak(utterance);
    }
  };

  const frontContent = isReversed ? currentCard.meaning : currentCard.word;
  const backContent = isReversed ? currentCard.word : currentCard.meaning;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="learning-mode-header">
        <div className="reverse-mode-toggle">
          <label htmlFor="reverse-mode">Reverse Mode</label>
          <label className="switch">
            <input 
              id="reverse-mode"
              type="checkbox" 
              checked={isReversed} 
              onChange={() => setIsReversed(!isReversed)} 
            />
            <span className="slider"></span>
          </label>
        </div>
      </div>

      <div style={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="card-container" onClick={handleFlip}>
          <div className={`card ${isFlipped ? 'flipped' : ''}`}>
            <div className="card-face card-front">
              <h2>{frontContent}</h2>
              {!isReversed && (
                <button onClick={handlePlaySound} style={{ position: 'absolute', bottom: '20px', right: '20px' }}>Play</button>
              )}
            </div>
            <div className="card-face card-back">
              <h2>{backContent}</h2>
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '20px' }}>
        <button onClick={handlePrev}>Previous</button>
        <span>{currentIndex + 1} / {deck.cards.length}</span>
        <button onClick={handleNext}>Next</button>
      </div>
    </div>
  );
};

export default LearningMode;
