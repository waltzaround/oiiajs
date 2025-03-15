import React, { useEffect } from 'react';
import styled, { keyframes, createGlobalStyle, css } from 'styled-components';

// Create a keyframe animation for the strobing gradient background
const strobeGradient = keyframes`
  0% {
    background-position: 0% 50%;
    background-size: 100% 100%;
  }
  25% {
    background-position: 100% 50%;
    background-size: 200% 200%;
  }
  50% {
    background-position: 50% 100%;
    background-size: 150% 150%;
  }
  75% {
    background-position: 50% 0%;
    background-size: 300% 300%;
  }
  100% {
    background-position: 0% 50%;
    background-size: 100% 100%;
  }
`;

// Create a global style that will be applied to the body element
const GlobalStyle = createGlobalStyle`
  body {
    transition: background 0.5s ease;
    ${props => props.$isActive && css`
      background: linear-gradient(
        45deg, 
        #ff00cc, 
        #3333ff, 
        #00ccff, 
        #33ff33, 
        #ffcc00, 
        #ff3333
      );
      background-size: 400% 400%;
      animation: ${strobeGradient} ${props => props.$speed || 10}s ease infinite;
    `}
  }
`;

// Component that applies the background effect
const BackgroundEffect = ({ isActive = false, speed = 10 }) => {
  // Add a class to the body element to prevent scrolling when active
  useEffect(() => {
    if (isActive) {
      document.body.classList.add('cat-invasion-active');
      
      // Store the original overflow style
      const originalOverflow = document.body.style.overflow;
      // Prevent scrolling
      document.body.style.overflow = 'hidden';
      
      return () => {
        // Restore original overflow and remove class when component unmounts
        document.body.style.overflow = originalOverflow;
        document.body.classList.remove('cat-invasion-active');
      };
    }
  }, [isActive]);
  
  return <GlobalStyle $isActive={isActive} $speed={speed} />;
};

export default BackgroundEffect;
