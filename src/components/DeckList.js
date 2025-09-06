
import React from 'react';

const DeckList = ({ decks, onSelectDeck, onStartQuiz, onEditDeck }) => {
  if (!decks || decks.length === 0) {
    return <p>No decks available. Create one to get started!</p>;
  }

  return (
    <div>
      {decks.map(deck => (
        <div key={deck.id} style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '16px', marginBottom: '16px' }}>
          <h3>{deck.name}</h3>
          <p>{deck.cards.length} cards</p>
          <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
            <button className="button-primary" style={{flexGrow: 1}} onClick={() => onSelectDeck(deck)}>✍️학습</button>
            <button className="button-secondary" style={{flexGrow: 1}} onClick={() => onStartQuiz(deck)}>🏆퀴즈</button>
            <button className="button-secondary" style={{flexGrow: 1}} onClick={() => onEditDeck(deck)}>✂️편집</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DeckList;
