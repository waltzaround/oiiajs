import React, { useEffect, useRef } from 'react';

// Create a single shared audio context for the entire application
// This prevents issues with context being closed during component remounts
let sharedAudioContext = null;

// Simple component that uses the Web Audio API for more reliable playback
const AudioPlayer = ({ src, isPlaying, loop = true }) => {
  // Refs to store audio nodes
  const sourceNodeRef = useRef(null);
  const audioBufferRef = useRef(null);
  const isLoadedRef = useRef(false);
  const isInitializedRef = useRef(false);
  
  // Initialize the audio context and load the audio file
  useEffect(() => {
    // Create or reuse audio context
    const initializeAudio = async () => {
      try {
        // Only initialize once
        if (isInitializedRef.current) return;
        
        // Create or get the shared audio context
        if (!sharedAudioContext) {
          const AudioContext = window.AudioContext || window.webkitAudioContext;
          sharedAudioContext = new AudioContext();
          console.log('Created new shared audio context');
        }
        
        // Check if context is in suspended state (browser autoplay policy)
        if (sharedAudioContext.state === 'suspended') {
          // Add a click handler to resume the context
          const resumeOnClick = () => {
            sharedAudioContext.resume().then(() => {
              console.log('Audio context resumed after user interaction');
              document.removeEventListener('click', resumeOnClick);
              
              // Try playing again if it should be playing
              if (isPlaying && isLoadedRef.current) {
                playAudio();
              }
            }).catch(err => {
              console.error('Failed to resume audio context:', err);
            });
          };
          
          document.addEventListener('click', resumeOnClick, { once: true });
          console.log('Added click handler to resume audio context');
        }
        
        // Load the audio file if not already loaded
        if (!isLoadedRef.current) {
          console.log('Loading audio from:', src);
          
          try {
            // Fetch the audio file
            const response = await fetch(src);
            if (!response.ok) {
              throw new Error(`Failed to fetch audio: ${response.status} ${response.statusText}`);
            }
            
            // Get array buffer from response
            const arrayBuffer = await response.arrayBuffer();
            console.log('Audio file fetched, decoding...');
            
            // Decode the audio data
            const audioBuffer = await sharedAudioContext.decodeAudioData(arrayBuffer);
            audioBufferRef.current = audioBuffer;
            isLoadedRef.current = true;
            console.log('Audio decoded successfully, ready to play');
            
            // If it should be playing, start playback
            if (isPlaying) {
              playAudio();
            }
          } catch (error) {
            console.error('Error loading audio:', error);
          }
        }
        
        isInitializedRef.current = true;
      } catch (error) {
        console.error('Error initializing audio:', error);
      }
    };
    
    initializeAudio();
    
    // No cleanup needed here as we're using a shared context
  }, [src]);
  
  // Handle play/pause changes
  useEffect(() => {
    if (isPlaying) {
      playAudio();
    } else {
      stopAudio();
    }
    
    // Cleanup function to stop audio when component unmounts
    return () => {
      stopAudio();
    };
  }, [isPlaying]);
  
  // Function to play audio
  const playAudio = () => {
    // Don't try to play if not loaded or context is not available
    if (!isLoadedRef.current || !audioBufferRef.current || !sharedAudioContext) {
      console.log('Cannot play audio: not loaded yet or context unavailable');
      return;
    }
    
    // Don't try to play if context is closed
    if (sharedAudioContext.state === 'closed') {
      console.error('Cannot play audio: audio context is closed');
      return;
    }
    
    try {
      // Resume audio context if it's suspended (browser policy)
      if (sharedAudioContext.state === 'suspended') {
        sharedAudioContext.resume().catch(err => {
          console.error('Failed to resume audio context:', err);
        });
        return; // Wait for the resume to complete before playing
      }
      
      // Stop any existing playback
      stopAudio();
      
      // Create a new source node
      const sourceNode = sharedAudioContext.createBufferSource();
      sourceNode.buffer = audioBufferRef.current;
      sourceNode.loop = loop;
      
      // Connect to destination (speakers)
      sourceNode.connect(sharedAudioContext.destination);
      
      // Start playback
      sourceNode.start(0);
      sourceNodeRef.current = sourceNode;
      console.log('Audio playback started');
    } catch (error) {
      console.error('Error playing audio:', error);
    }
  };
  
  // Function to stop audio
  const stopAudio = () => {
    if (sourceNodeRef.current) {
      try {
        sourceNodeRef.current.stop();
        sourceNodeRef.current.disconnect();
        sourceNodeRef.current = null;
        console.log('Audio playback stopped');
      } catch (error) {
        // Ignore errors when stopping (might already be stopped)
        sourceNodeRef.current = null;
      }
    }
  };
  
  // This component doesn't render anything visible
  return null;
};

export default AudioPlayer;
