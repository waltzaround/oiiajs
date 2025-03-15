import React, { memo, useMemo } from 'react';
import styled, { keyframes, css } from 'styled-components';
import { getRandomPosition, getRandomRotation, getRandomDelay, getRandomDuration } from '../assets/cat-data';

// Create floating animation with 3D rotation
const float = keyframes`
  0% {
    transform: translate(0, 0) rotate(0deg) rotateY(0deg);
  }
  25% {
    transform: translate(10px, 15px) rotate(5deg) rotateY(180deg);
  }
  50% {
    transform: translate(-5px, 10px) rotate(-5deg) rotateY(360deg);
  }
  75% {
    transform: translate(-15px, -5px) rotate(3deg) rotateY(180deg);
  }
  100% {
    transform: translate(0, 0) rotate(0deg) rotateY(0deg);
  }
`;

// Create a separate Y-axis rotation animation
const rotateY = keyframes`
  0% {
    transform: rotateY(0deg);
  }
  50% {
    transform: rotateY(180deg);
  }
  100% {
    transform: rotateY(360deg);
  }
`;

// Create a rapid spin animation
const rapidSpin = keyframes`
  0% {
    transform: rotate(0deg) scale(1);
  }
  50% {
    transform: rotate(180deg) scale(1.1);
  }
  100% {
    transform: rotate(360deg) scale(1);
  }
`;

// Create a scaling animation
const scale = keyframes`
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.3);
  }
  100% {
    transform: scale(1);
  }
`;

// Create a combined scaling and floating animation
const scaleAndFloat = keyframes`
  0% {
    transform: translate(0, 0) rotate(0deg) scale(1);
  }
  25% {
    transform: translate(10px, 15px) rotate(5deg) scale(1.2);
  }
  50% {
    transform: translate(-5px, 10px) rotate(-5deg) scale(1.3);
  }
  75% {
    transform: translate(-15px, -5px) rotate(3deg) scale(1.1);
  }
  100% {
    transform: translate(0, 0) rotate(0deg) scale(1);
  }
`;

// Create a pulsing animation
const pulse = keyframes`
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.5);
  }
  100% {
    transform: scale(1);
  }
`;

// Create a bounce animation
const bounce = keyframes`
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0) scale(1);
  }
  40% {
    transform: translateY(-30px) scale(1.2);
  }
  60% {
    transform: translateY(-15px) scale(0.8);
  }
`;

// Create a wobble animation
const wobble = keyframes`
  0% {
    transform: scale(1) rotate(0);
  }
  15% {
    transform: scale(1.1) rotate(5deg);
  }
  30% {
    transform: scale(1.2) rotate(-5deg);
  }
  45% {
    transform: scale(1.1) rotate(3deg);
  }
  60% {
    transform: scale(1) rotate(-3deg);
  }
  75% {
    transform: scale(0.9) rotate(1deg);
  }
  100% {
    transform: scale(1) rotate(0);
  }
`;

// Create a flip animation
const flip = keyframes`
  0% {
    transform: perspective(400px) rotateY(0) scale(1);
  }
  50% {
    transform: perspective(400px) rotateY(180deg) scale(1.2);
  }
  100% {
    transform: perspective(400px) rotateY(360deg) scale(1);
  }
`;

// Function to get random rotation duration
const getRandomRotationDuration = (min = 0.1, max = 0.3) => {
  return Math.random() * (max - min) + min;
};

// Function to get random scale duration
const getRandomScaleDuration = (min = 2, max = 5) => {
  return Math.random() * (max - min) + min;
};

// Function to get random animation type
const getRandomAnimationType = () => {
  const types = ['pulse', 'bounce', 'wobble', 'flip', 'scale', 'scaleFloat'];
  return types[Math.floor(Math.random() * types.length)];
};

// Animation styles based on animation state
const getAnimationStyles = (animationState) => {
  switch(animationState) {
    case 'stationary':
      return css`
        animation: none;
        transform: rotate(0deg);
      `;
    case 'spinning':
      return css`
        animation: ${rapidSpin} 0.5s linear infinite;
      `;
    case 'scaling':
      return css`
        animation: ${scale} ${props => props.$scaleDuration}s ease-in-out infinite;
      `;
    case 'scaleFloat':
      return css`
        animation: ${scaleAndFloat} ${props => props.$duration}s ease-in-out infinite;
      `;
    case 'pulse':
      return css`
        animation: ${pulse} ${props => props.$scaleDuration * 0.8}s cubic-bezier(0.4, 0, 0.6, 1) infinite;
      `;
    case 'bounce':
      return css`
        animation: ${bounce} ${props => props.$scaleDuration * 1.2}s ease infinite;
      `;
    case 'wobble':
      return css`
        animation: ${wobble} ${props => props.$scaleDuration}s ease-in-out infinite;
      `;
    case 'flip':
      return css`
        animation: ${flip} ${props => props.$scaleDuration * 1.5}s ease-in-out infinite;
        transform-style: preserve-3d;
      `;
    case 'floating':
    default:
      return css`
        animation: 
          ${float} ${props => props.$duration}s ease-in-out infinite,
          ${rotateY} ${props => props.$rotationDuration}s linear infinite;
      `;
  }
};

// Styled component for the cat image - using $-prefixed props to avoid DOM warnings
const CatImage = styled.img.attrs(props => ({
  alt: "Floating cat",
  src: props.$src, // Set src directly in attrs to ensure it's properly handled
  style: {
    left: `${props.$x}vw`,
    top: `${props.$y}vh`,
    transform: props.$animationState === 'stationary' ? `rotate(${props.$rotation}deg)` : undefined,
    animationDelay: props.$animationState === 'floating' ? `${props.$delay}s, ${props.$rotationDelay}s` : 
                   props.$animationState === 'scaling' || 
                   props.$animationState === 'pulse' || 
                   props.$animationState === 'bounce' || 
                   props.$animationState === 'wobble' || 
                   props.$animationState === 'flip' ? `${props.$scaleDelay}s` :
                   props.$animationState === 'scaleFloat' ? `${props.$delay}s` : undefined,
  }
}))`
  position: fixed;
  width: ${props => props.$size}px;
  height: auto;
  z-index: 9999;
  ${props => getAnimationStyles(props.$animationState)}
  pointer-events: none;
  border-radius: 50%;
  transform-style: preserve-3d;
  perspective: 1000px;
  backface-visibility: visible;
  transition: all 0.3s ease-in-out;
`;

// Use memo to prevent unnecessary re-renders
const Cat = memo(({ src, size, animationState = 'floating' }) => {
  // Generate all random values once using useMemo to prevent recalculation on re-renders
  const catProps = useMemo(() => {
    return {
      position: getRandomPosition(),
      rotation: getRandomRotation(),
      delay: getRandomDelay(),
      duration: getRandomDuration(),
      rotationDuration: getRandomRotationDuration(),
      rotationDelay: getRandomDelay(2),
      scaleDuration: getRandomScaleDuration(),
      scaleDelay: getRandomDelay(1),
      randomAnimationType: getRandomAnimationType()
    };
  }, []);
  
  // If animationState is 'random', use the randomly generated animation type
  const finalAnimationState = animationState === 'random' ? catProps.randomAnimationType : animationState;
  
  return (
    <CatImage 
      $src={src} // Pass src as a styled-component prop with $ prefix
      $x={catProps.position.x}
      $y={catProps.position.y}
      $size={size}
      $rotation={catProps.rotation}
      $delay={catProps.delay}
      $duration={catProps.duration}
      $rotationDuration={catProps.rotationDuration}
      $rotationDelay={catProps.rotationDelay}
      $scaleDuration={catProps.scaleDuration}
      $scaleDelay={catProps.scaleDelay}
      $animationState={finalAnimationState}
    />
  );
});

export default Cat;
