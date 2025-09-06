import React from 'react';
import './QuizModeSelection.css';

const QuizModeSelection = ({ onSelect, onCancel }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Choose Quiz Mode</h2>
        <div className="modal-actions">
          <button className="button-primary" onClick={() => onSelect('multiple-choice')}>Meaning Multiple Choice</button>
          <button className="button-primary" onClick={() => onSelect('typing')}>Word Typing</button>
        </div>
        <button className="button-secondary" onClick={onCancel} style={{marginTop: '1rem'}}>Cancel</button>
      </div>
    </div>
  );
};

export default QuizModeSelection;
