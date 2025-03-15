import React, { useState, useEffect, forwardRef, useImperativeHandle, useRef } from 'react';
import styled from 'styled-components';
import Cat from './Cat';
import AudioPlayer from './AudioPlayer';
import BackgroundEffect from './BackgroundEffect';
import { getRandomSize } from '../assets/cat-data';
// Import both the cat image and the fallback
import catImage from '../assets/cat.png';
import { catBase64 } from '../assets/cat-base64';
// Import the audio file directly
import oiiaSound from '../assets/oiia.mp3';

const CatContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 9998;
`;

// Animation states - now including scaling animations and random option
const ANIMATION_STATES = ['floating', 'stationary', 'spinning', 'scaling', 'scaleFloat', 'pulse', 'bounce', 'wobble', 'flip', 'random'];

// Simple function to create cats array outside of component
const createCatsArray = (count, minSize, maxSize, images) => {
  return Array.from({ length: count }, (_, index) => ({
    id: `cat-${index}-${Math.random().toString(36).substring(2, 9)}`,
    src: images[index % images.length],
    size: getRandomSize(minSize, maxSize),
    animationState: 'random' // Default to random animation state for more variety
  }));
};

// Function to create a single new cat
const createNewCat = (minSize, maxSize, images) => {
  return {
    id: `cat-${Math.random().toString(36).substring(2, 9)}`,
    src: images[Math.floor(Math.random() * images.length)],
    size: getRandomSize(minSize, maxSize),
    animationState: 'random' // Default to random animation state for more variety
  };
};

const CatInvasion = forwardRef((props, ref) => {
  // Destructure props with defaults
  const { 
    count = 256, 
    minSize = 64, 
    maxSize = 600,
    autoStart = true,
    customImages = [],
    catImage: customCatImage = catImage,
    playSound = true,
    enableBackgroundEffect = true,
    backgroundAnimationSpeed = 10,
    defaultAnimationState = 'random', 
    maxCats = 512 
  } = props;
  
  // Use ref for active state to prevent infinite loops
  const isActiveRef = useRef(autoStart);
  const [cats, setCats] = useState([]);
  
  // State for audio playback
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  
  // Determine which images to use - with fallback
  const images = customImages.length > 0 ? customImages : [customCatImage || catBase64];
  
  // Initialize cats only once on mount
  useEffect(() => {
    if (isActiveRef.current) {
      // Create cats with the default animation state
      setCats(createCatsArray(count, minSize, maxSize, images).map(cat => ({
        ...cat,
        animationState: defaultAnimationState
      })));
      
      if (playSound) {
        setIsAudioPlaying(true);
      }
    }
    
    // Cleanup function
    return () => {
      isActiveRef.current = false;
      setIsAudioPlaying(false);
    };
  }, []);
  
  // Effect for randomly adding and removing cats while active
  useEffect(() => {
    if (!isActiveRef.current) return;
    
    // Function to randomly add or remove cats
    const updateCats = () => {
      if (!isActiveRef.current) return;
      
      setCats(prevCats => {
        // Random chance to add or remove a cat
        const action = Math.random();
        
        if (action < 0.3 && prevCats.length > Math.floor(count / 2)) {
          // Remove a random cat (30% chance if we have more than half the initial count)
          const randomIndex = Math.floor(Math.random() * prevCats.length);
          return [
            ...prevCats.slice(0, randomIndex),
            ...prevCats.slice(randomIndex + 1)
          ];
        } else if (action > 0.5 && prevCats.length < maxCats) {
          // Add a new cat (50% chance if we have less than the max cat limit)
          // Add multiple cats at once for faster growth
          const numCatsToAdd = Math.floor(Math.random() * 3) + 1; 
          const newCats = Array.from({ length: numCatsToAdd }, () => {
            const newCat = createNewCat(minSize, maxSize, images);
            newCat.animationState = defaultAnimationState;
            return newCat;
          });
          
          return [...prevCats, ...newCats];
        }
        
        // 20% chance to do nothing
        return prevCats;
      });
    };
    
    // Set up interval to randomly add/remove cats - faster interval for more dynamic changes
    const interval = setInterval(updateCats, 500 + Math.random() * 500);
    
    return () => {
      clearInterval(interval);
    };
  }, [count, minSize, maxSize, images, defaultAnimationState, maxCats]);
  
  // Effect for randomly changing cat animation states
  useEffect(() => {
    if (!isActiveRef.current) return;
    
    // Function to randomly change animation states
    const updateAnimationStates = () => {
      if (!isActiveRef.current) return;
      
      setCats(prevCats => {
        // Select multiple random cats to change (up to 10% of cats)
        if (prevCats.length === 0) return prevCats;
        
        const numCatsToChange = Math.max(1, Math.floor(prevCats.length * 0.1));
        const catsToChange = new Set();
        
        // Select random cats to change
        while (catsToChange.size < numCatsToChange && catsToChange.size < prevCats.length) {
          catsToChange.add(Math.floor(Math.random() * prevCats.length));
        }
        
        // Create a new array with the updated cats
        return prevCats.map((cat, index) => {
          if (catsToChange.has(index)) {
            // Get a random animation state, but exclude 'random' from direct assignment
            const randomState = ANIMATION_STATES.filter(state => state !== 'random')[
              Math.floor(Math.random() * (ANIMATION_STATES.length - 1))
            ];
            return { ...cat, animationState: randomState };
          }
          return cat;
        });
      });
    };
    
    // Set up interval to randomly change animation states - faster interval for more dynamic changes
    const interval = setInterval(updateAnimationStates, 300 + Math.random() * 300);
    
    return () => {
      clearInterval(interval);
    };
  }, []);
  
  // Methods for controlling the cat invasion
  const start = () => {
    isActiveRef.current = true;
    // Create cats with the default animation state
    setCats(createCatsArray(count, minSize, maxSize, images).map(cat => ({
      ...cat,
      animationState: defaultAnimationState
    })));
    
    // Play audio when explicitly started by user interaction
    if (playSound) {
      console.log('Starting audio playback');
      setIsAudioPlaying(true);
    }
  };
  
  const stop = () => {
    isActiveRef.current = false;
    setCats([]);
    
    // Stop audio when stopping
    setIsAudioPlaying(false);
  };
  
  const toggle = () => {
    if (isActiveRef.current) {
      stop();
    } else {
      start();
    }
  };
  
  // Add method to add more cats
  const addCats = (additionalCount = 50) => {
    if (!isActiveRef.current) return;
    
    setCats(prevCats => {
      const newCats = createCatsArray(additionalCount, minSize, maxSize, images).map(cat => ({
        ...cat,
        animationState: defaultAnimationState
      }));
      return [...prevCats, ...newCats];
    });
  };
  
  // Expose methods via ref
  useImperativeHandle(ref, () => ({
    start,
    stop,
    toggle,
    addCats, 
    isActive: isActiveRef.current
  }), []);
  
  // Don't render anything if not active
  if (!isActiveRef.current) return null;
  
  return (
    <CatContainer>
      {/* Background effect component */}
      {enableBackgroundEffect && (
        <BackgroundEffect 
          isActive={isActiveRef.current} 
          speed={backgroundAnimationSpeed}
        />
      )}
      
      {/* Use the AudioPlayer component */}
      {playSound && (
        <AudioPlayer 
          src={oiiaSound}
          isPlaying={isAudioPlaying}
          loop={true}
        />
      )}
      {cats.map(cat => (
        <Cat 
          key={cat.id}
          src={cat.src}
          size={cat.size}
          animationState={cat.animationState}
        />
      ))}
    </CatContainer>
  );
});

// Add display name for debugging
CatInvasion.displayName = 'CatInvasion';

export default CatInvasion;
