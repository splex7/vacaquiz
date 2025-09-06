
import React from 'react';
import DeckList from './DeckList';

const ParentDashboard = ({
  decks,
  onStartLearning,
  onStartQuiz,
  onAddDeck,
  onEditDeck,
}) => {
  return (
    <div className="parent-dashboard">
      <DeckList
        decks={decks}
        onSelectDeck={onStartLearning} // DeckList가 기대하는 prop명이 onSelectDeck이라면 이렇게 전달
        onStartQuiz={onStartQuiz}
        onEditDeck={onEditDeck}
      />
      {/* onAddDeck을 쓰고 싶다면 버튼 등으로 연결 */}
      <button className="btn btn-primary" onClick={onAddDeck}>
        ✚ 새로운 덱 추가
      </button>
    </div>
  );
};

export default ParentDashboard;
