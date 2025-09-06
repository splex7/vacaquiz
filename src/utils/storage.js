
const DECKS_STORAGE_KEY = 'voca-decks';

const sampleWords = [
  { id: 1, word: 'Swim', meaning: '수영하다' },
  { id: 2, word: 'Run', meaning: '달리다' },
  { id: 3, word: 'Eat', meaning: '먹다' },
  { id: 4, word: 'Drink', meaning: '마시다' },
  { id: 5, word: 'Go', meaning: '가다' },
  { id: 6, word: 'Come', meaning: '오다' },
  { id: 7, word: 'See', meaning: '보다' },
  { id: 8, word: 'Look', meaning: '바라보다' },
  { id: 9, word: 'Sit', meaning: '앉다' },
  { id: 10, word: 'Stand', meaning: '서다' },
  { id: 11, word: 'Walk', meaning: '걷다' },
  { id: 12, word: 'Read', meaning: '읽다' },
  { id: 13, word: 'Write', meaning: '쓰다' },
  { id: 14, word: 'Open', meaning: '열다' },
  { id: 15, word: 'Close', meaning: '닫다' },
  { id: 16, word: 'Sleep', meaning: '자다' },
  { id: 17, word: 'Play', meaning: '놀다' },
  { id: 18, word: 'Jump', meaning: '뛰다' },
  { id: 19, word: 'Sing', meaning: '노래하다' },
  { id: 20, word: 'Talk', meaning: '말하다' },
];

const isIOS = () => {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
};

export const getDefaultVoice = () => {
  if (isIOS()) {
    return 'Samantha';
  }
  return null;
};

const initialDecks = [
  {
    id: 1,
    name: 'Sample Deck',
    cards: sampleWords,
    voice: getDefaultVoice(),
    multipleChoiceQuizTimer: 5,
    typingQuizTimer: -1, // -1 for unlimited
  },
];

export const getDecks = () => {
  try {
    const decks = localStorage.getItem(DECKS_STORAGE_KEY);
    if (decks) {
      return JSON.parse(decks);
    } else {
      localStorage.setItem(DECKS_STORAGE_KEY, JSON.stringify(initialDecks));
      return initialDecks;
    }
  } catch (error) {
    console.error('Error getting decks from localStorage', error);
    return initialDecks;
  }
};

export const saveDecks = (decks) => {
  try {
    localStorage.setItem(DECKS_STORAGE_KEY, JSON.stringify(decks));
  } catch (error) {
    console.error('Error saving decks to localStorage', error);
  }
};
