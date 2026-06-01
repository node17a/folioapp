import { useState, useEffect } from 'react';

export const useScrollProgress = () => {
  const [progress, setProgress] = useState(0);
  const [currentSection, setCurrentSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = Math.min(scrollTop / docHeight, 1);
      setProgress(progress);

      // Determine current section
      const sections = ['hero', 'vibe', 'portfolio'];
      const sectionHeight = docHeight / sections.length;
      const currentIndex = Math.floor(scrollTop / sectionHeight);
      setCurrentSection(sections[currentIndex] || 'hero');
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return { progress, currentSection };
};