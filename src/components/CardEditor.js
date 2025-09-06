import React, { useState, useEffect } from 'react';
import './CardEditor.css';

const CardEditor = ({ deck, onSave, onCancel, onDelete }) => {
  const [deckName, setDeckName] = useState(deck.name);
  const [cards, setCards] = useState(deck.cards);
  const [ttsVoice, setTtsVoice] = useState(deck.voice);
  const [multipleChoiceQuizTimer, setMultipleChoiceQuizTimer] = useState(deck.multipleChoiceQuizTimer || 5);
  const [typingQuizTimer, setTypingQuizTimer] = useState(deck.typingQuizTimer || -1);
  const [availableVoices, setAvailableVoices] = useState([]);
  const [showCsvMode, setShowCsvMode] = useState(false);
  const [csvData, setCsvData] = useState('');

  useEffect(() => {
    const getVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      setAvailableVoices(voices);
    };
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = getVoices;
    }
    getVoices();
  }, []);

  const handleCardChange = (index, field, value) => {
    const newCards = [...cards];
    newCards[index][field] = value;
    setCards(newCards);
  };

  const handleAddCard = () => {
    if (cards.length < 20) {
      setCards([...cards, { id: `card-new-${Date.now()}`, word: '', meaning: '' }]);
    }
  };

  const handleRemoveCard = (index) => {
    const newCards = cards.filter((_, i) => i !== index);
    setCards(newCards);
  };

  const handleSave = () => {
    if (cards.length < 8) {
      alert('A deck must have at least 8 cards.');
      return;
    }
    if (cards.length > 20) {
      alert('A deck can have at most 20 cards.');
      return;
    }
    onSave({ ...deck, name: deckName, cards, voice: ttsVoice, multipleChoiceQuizTimer, typingQuizTimer });
  };

  const handleEnterCsvMode = () => {
    const csvString = cards.map(card => `${card.word},${card.meaning}`).join('\n');
    setCsvData(csvString);
    setShowCsvMode(true);
  };

  const handleUpdateFromCsv = () => {
    const lines = csvData.split('\n');
    const newCards = lines.map(line => {
      const [word, meaning] = line.split(',').map(item => item.trim());
      if (word && meaning) {
        return { id: `card-new-${Date.now()}-${Math.random()}`, word, meaning };
      }
      return null;
    }).filter(Boolean);

    if (newCards.length > 20) {
      alert('You can have at most 20 cards. Please reduce the number of lines.');
      return;
    }

    setCards(newCards);
    setShowCsvMode(false);
    setCsvData('');
  };

  if (showCsvMode) {
    return (
      <div className="card-editor">
        <h3>Edit in CSV Mode</h3>
        <p>여기에서 덱을 수정하세요. 한줄이 카드 하나입니다.</p>
        <p>예시) Swim,수영하다 (쉼표로 구분) </p>
        <textarea
          className="form-control csv-textarea"
          value={csvData}
          onChange={(e) => setCsvData(e.target.value)}
          placeholder="Swim,수영하다\nRun,달리다"
        />
        <div className="editor-actions">
          <button className="button-secondary" onClick={() => setShowCsvMode(false)}>Cancel</button>
          <button className="button-primary" onClick={handleUpdateFromCsv}>Update Cards</button>
        </div>
      </div>
    );
  }

  return (
    <div className="card-editor">
      <div className="editor-section">
        <h3>Deck Settings</h3>
        <div className="form-group">
          <label htmlFor="deck-name">Deck Name</label>
          <input
            id="deck-name"
            type="text"
            value={deckName}
            onChange={(e) => setDeckName(e.target.value)}
            placeholder="Enter Deck Name"
            className="form-control"
          />
        </div>
        <div className="form-group">
          <label htmlFor="tts-voice">Text-to-Speech Voice</label>
          <select
            id="tts-voice"
            value={ttsVoice || ''}
            onChange={(e) => setTtsVoice(e.target.value || null)}
            className="form-control"
          >
            <option value="">Device Default</option>
            {availableVoices.map(voice => (
              <option key={voice.name} value={voice.name}>
                {voice.name} ({voice.lang})
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="multiple-choice-quiz-timer">Multiple Choice Quiz Timer (seconds)</label>
          <select
            id="multiple-choice-quiz-timer"
            value={multipleChoiceQuizTimer}
            onChange={(e) => setMultipleChoiceQuizTimer(Number(e.target.value))}
            className="form-control"
          >
            <option value={3}>3</option>
            <option value={5}>5</option>
            <option value={8}>8</option>
            <option value={10}>10</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="typing-quiz-timer">Typing Quiz Timer (seconds)</label>
          <select
            id="typing-quiz-timer"
            value={typingQuizTimer}
            onChange={(e) => setTypingQuizTimer(Number(e.target.value))}
            className="form-control"
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={-1}>Unlimited</option>
          </select>
        </div>
      </div>

      <div className="editor-section">
        <div className="section-header">
          <h3 className="section-title">
            Cards <span className="count">({cards.length})</span>
          </h3>

          <button
            className="button-secondary button-compact"
            onClick={handleEnterCsvMode}
          >
            CSV 모드로 편집
          </button>
        </div>

        <div className="card-list">
          {cards.map((card, index) => (
            <div key={card.id || index} className="card-list-item">
              <div className="card-inputs">
                <input
                  type="text"
                  value={card.word}
                  onChange={(e) => handleCardChange(index, 'word', e.target.value)}
                  placeholder="English Word"
                  className="form-control"
                />
                <input
                  type="text"
                  value={card.meaning}
                  onChange={(e) => handleCardChange(index, 'meaning', e.target.value)}
                  placeholder="Korean Meaning"
                  className="form-control"
                />
              </div>
              <button className="delete-card-btn" onClick={() => handleRemoveCard(index)}>🗑️</button>
            </div>
          ))}
        </div>

        {cards.length < 20 && (
          <button className="add-card-btn" onClick={handleAddCard}>+ Add Card</button>
        )}
      </div>

      <div className="editor-actions">
        <button className="button-danger" onClick={() => onDelete(deck.id)} style={{ marginRight: 'auto' }}>Delete Deck</button>
        <button className="button-secondary" onClick={onCancel}>Cancel</button>
        <button className="button-primary" onClick={handleSave}>Save Deck</button>
      </div>
    </div>
  );
};

export default CardEditor;

