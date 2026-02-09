import React, { createContext, useContext, useState, ReactNode } from 'react';

type Mood = 'happy' | 'neutral' | 'sleepy' | 'playful' | 'hungry';

interface PetContextType {
  mood: Mood;
  message: string;
  setMood: (mood: Mood) => void;
  celebrate: () => void;
  encourage: () => void;
  greet: () => void;
  sleep: () => void;
  wake: () => void;
}

const PetContext = createContext<PetContextType | undefined>(undefined);

export const PetProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [mood, setMood] = useState<Mood>('happy');
  const [message, setMessage] = useState('');

  const showMessage = (msg: string) => {
    setMessage(msg);
    setTimeout(() => setMessage(''), 3000);
  };

  const celebrate = () => {
    setMood('happy');
    showMessage('Yum! Thanks for the treat!');
  };

  const encourage = () => {
    setMood('playful');
    showMessage('This is fun! Let\'s play more!');
  };

  const greet = () => {
    showMessage('Hi there! Ready to learn?');
  };

  const sleep = () => {
    setMood('sleepy');
    showMessage('Time to rest... zzz');
  };

  const wake = () => {
    setMood('happy');
    showMessage('I\'m refreshed and ready!');
  };

  return (
    <PetContext.Provider value={{ mood, message, setMood, celebrate, encourage, greet, sleep, wake }}>
      {children}
    </PetContext.Provider>
  );
};

export const usePet = () => {
  const context = useContext(PetContext);
  if (!context) throw new Error('usePet must be used within PetProvider');
  return context;
};
