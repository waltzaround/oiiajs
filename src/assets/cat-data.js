// Generate random position within viewport
export const getRandomPosition = () => {
  return {
    x: Math.random() * 100,
    y: Math.random() * 100,
  };
};

// Generate random size between min and max
export const getRandomSize = (min = 30, max = 150) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

// Generate random rotation
export const getRandomRotation = () => {
  return Math.floor(Math.random() * 360);
};

// Generate random delay for animation
export const getRandomDelay = (max = 5) => {
  return Math.random() * max;
};

// Generate random duration for animation
export const getRandomDuration = (min = 10, max = 30) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};
