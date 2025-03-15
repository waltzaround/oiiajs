import CatInvasion from './components/CatInvasion';
import BackgroundEffect from './components/BackgroundEffect';
import catImage from './assets/cat.png';
import { catBase64 } from './assets/cat-base64';
import oiiaSound from './assets/oiia.mp3';

// Export both the component and the cat image for users to customize
export default CatInvasion;
export { 
  catImage, 
  catBase64, 
  oiiaSound,
  BackgroundEffect 
};
