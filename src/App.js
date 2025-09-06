
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import ParentDashboard from './components/ParentDashboard';
import LearningMode from './components/LearningMode';
import QuizMode from './components/QuizMode';
import TypingQuizMode from './components/TypingQuizMode';
import QuizModeSelection from './components/QuizModeSelection';
import CardEditor from './components/CardEditor';
import { getDecks, saveDecks, getDefaultVoice } from './utils/storage';

const App = () => {
  const [decks, setDecks] = useState([]);
  const [currentView, setCurrentView] = useState('parent'); // parent, learning, quiz, editing, typing-quiz
  const [selectedDeck, setSelectedDeck] = useState(null);
  const [editingDeck, setEditingDeck] = useState(null);
  const [showQuizModeSelection, setShowQuizModeSelection] = useState(false);
  const [quizDeck, setQuizDeck] = useState(null);

  useEffect(() => {
    setDecks(getDecks());
  }, []);

  useEffect(() => {
    if (decks.length > 0) {
      saveDecks(decks);
    }
  }, [decks]);

  const handleStartLearning = (deck) => {
    setSelectedDeck(deck);
    setCurrentView('learning');
  };

  const handleStartQuiz = (deck) => {
    setQuizDeck(deck);
    setShowQuizModeSelection(true);
  };

  const handleQuizModeSelect = (mode) => {
    setSelectedDeck(quizDeck);
    if (mode === 'multiple-choice') {
      setCurrentView('quiz');
    } else if (mode === 'typing') {
      setCurrentView('typing-quiz');
    }
    setShowQuizModeSelection(false);
    setQuizDeck(null);
  };

  const handleAddDeck = () => {
    const newDeck = { 
      id: Date.now(), 
      name: 'New Deck', 
      cards: [], 
      voice: getDefaultVoice(),
      multipleChoiceQuizTimer: 5,
      typingQuizTimer: -1,
    };
    setEditingDeck(newDeck);
    setCurrentView('editing');
  };

  const handleEditDeck = (deck) => {
    setEditingDeck(deck);
    setCurrentView('editing');
  };

  const handleSaveDeck = (updatedDeck) => {
    const index = decks.findIndex(d => d.id === updatedDeck.id);
    if (index > -1) {
      const newDecks = [...decks];
      newDecks[index] = updatedDeck;
      setDecks(newDecks);
    } else {
      setDecks([...decks, updatedDeck]);
    }
    setEditingDeck(null);
    setCurrentView('parent');
  };

  const handleDeleteDeck = (deckId) => {
    if (window.confirm('Are you sure you want to permanently delete this deck?')) {
      const updatedDecks = decks.filter(deck => deck.id !== deckId);
      setDecks(updatedDecks);
      handleExitMode();
    }
  };

  const handleExitMode = () => {
    setSelectedDeck(null);
    setEditingDeck(null);
    setCurrentView('parent');
  };

  const renderContent = () => {
    switch (currentView) {
      case 'learning':
        return <LearningMode deck={selectedDeck} onExit={handleExitMode} />;
      case 'quiz':
        return <QuizMode deck={selectedDeck} onExit={handleExitMode} />;
      case 'typing-quiz':
        return <TypingQuizMode deck={selectedDeck} onExit={handleExitMode} />;
      case 'editing':
        return <CardEditor deck={editingDeck} onSave={handleSaveDeck} onCancel={handleExitMode} onDelete={handleDeleteDeck} />;
      case 'parent':
      default:
        return (
          <ParentDashboard
            decks={decks}
            onStartLearning={handleStartLearning}
            onStartQuiz={handleStartQuiz}
            onAddDeck={handleAddDeck}
            onEditDeck={handleEditDeck}
          />
        );
    }
  };

  const getHeaderTitle = () => {
    if (currentView === 'learning' || currentView === 'quiz' || currentView === 'typing-quiz') {
      return selectedDeck.name;
    }
    if (currentView === 'editing') {
      return editingDeck.name === 'New Deck' ? 'Add Deck' : 'Edit Deck';
    }
    return 'VocaQuiz';
  };

  return (
    <div className="app-container">
      <Header 
        title={getHeaderTitle()}
        showBackButton={currentView !== 'parent'}
        onBack={handleExitMode}
      />
      <main className="main-content">{renderContent()}</main>
      {currentView === 'parent' && <BottomNav currentView={currentView} setCurrentView={setCurrentView} />}
      {showQuizModeSelection && (
        <QuizModeSelection 
          onSelect={handleQuizModeSelect} 
          onCancel={() => setShowQuizModeSelection(false)} 
        />
      )}
    </div>
  );
};

export default App;
