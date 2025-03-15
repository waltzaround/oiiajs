import React, { useRef, useState } from 'react';
import CatInvasion from 'react-cat-invasion';
import './App.css';

function App() {
  const [catCount, setCatCount] = useState(10);
  const [minSize, setMinSize] = useState(30);
  const [maxSize, setMaxSize] = useState(150);
  const catInvasionRef = useRef();

  const handleToggleCats = () => {
    if (catInvasionRef.current) {
      catInvasionRef.current.toggle();
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>React Cat Invasion Demo</h1>
        <p>A fun React component that renders cats all over your screen!</p>
      </header>

      

      <div className="content">
        <p>
          This is a demo of the <code>react-cat-invasion</code> package. 
          It adds floating cats to your React application with minimal effort.
        </p>
        <p>
          Use the controls above to customize the cat invasion, or check out 
          the <a href="https://github.com/waltzaround/oiiajs">documentation</a> for more options.
        </p>
      </div>

      {/* Add the CatInvasion component */}
      <CatInvasion 
        count={catCount}
        minSize={minSize}
        maxSize={maxSize}
        autoStart={true}
        ref={catInvasionRef}
      />
    </div>
  );
}

export default App;
