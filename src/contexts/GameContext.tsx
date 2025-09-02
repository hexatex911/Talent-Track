import React, { createContext, useContext, useState, ReactNode } from 'react';

interface GameContextType {
  score: number;
  level: number;
  isPlaying: boolean;
  startGame: () => void;
  endGame: () => void;
  updateScore: (points: number) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const useGame = () => {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};

interface GameProviderProps {
  children: ReactNode;
}

export const GameProvider: React.FC<GameProviderProps> = ({ children }) => {
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);

  const startGame = () => {
    setIsPlaying(true);
    setScore(0);
    setLevel(1);
  };

  const endGame = () => {
    setIsPlaying(false);
  };

  const updateScore = (points: number) => {
    setScore(prev => {
      const newScore = prev + points;
      // Level up every 1000 points
      setLevel(Math.floor(newScore / 1000) + 1);
      return newScore;
    });
  };

  const value: GameContextType = {
    score,
    level,
    isPlaying,
    startGame,
    endGame,
    updateScore
  };

  return (
    <GameContext.Provider value={value}>
      {children}
    </GameContext.Provider>
  );
};