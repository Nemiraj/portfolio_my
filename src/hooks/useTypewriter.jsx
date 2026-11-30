import { useState, useEffect } from 'react';

const useTypewriter = (words, speed = 100, delay = 2000) => {
  const [currentWord, setCurrentWord] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const currentFullWord = words[wordIndex];
    
    const timeout = setTimeout(() => {
      if (isPaused) {
        setIsPaused(false);
        setIsDeleting(true);
        return;
      }

      if (isDeleting) {
        setCurrentWord(currentWord.substring(0, currentWord.length - 1));
        
        if (currentWord === '') {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      } else {
        setCurrentWord(currentFullWord.substring(0, currentWord.length + 1));
        
        if (currentWord === currentFullWord) {
          setIsPaused(true);
        }
      }
    }, isDeleting ? speed / 2 : speed);

    return () => clearTimeout(timeout);
  }, [currentWord, wordIndex, isDeleting, isPaused, words, speed]);

  return currentWord;
};

export default useTypewriter;
