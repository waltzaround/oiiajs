# React Cat Invasion

A fun React component that renders animated cats floating all over the screen. Perfect for adding some feline fun to your Vite React application!

## Installation

```bash
npm install react-cat-invasion
# or
yarn add react-cat-invasion
```

## Usage

### Basic Usage

```jsx
import React from 'react';
import CatInvasion from 'react-cat-invasion';

function App() {
  return (
    <div className="App">
      <h1>My Awesome App</h1>
      {/* Add the cat invasion component */}
      <CatInvasion />
      
      {/* Your other content */}
    </div>
  );
}

export default App;
```

### Customization

You can customize the cat invasion with various props:

```jsx
import React, { useRef } from 'react';
import CatInvasion from 'react-cat-invasion';

function App() {
  const catInvasionRef = useRef();
  
  const handleToggleCats = () => {
    // Access methods via ref
    catInvasionRef.current.toggle();
  };
  
  return (
    <div className="App">
      <h1>My Awesome App</h1>
      
      <button onClick={handleToggleCats}>Toggle Cats</button>
      
      <CatInvasion 
        count={15} // Number of cats (default: 10)
        minSize={50} // Minimum cat size in pixels (default: 30)
        maxSize={200} // Maximum cat size in pixels (default: 150)
        autoStart={true} // Start automatically (default: true)
        customImages={[
          // Optional: provide your own cat images
          'https://example.com/cat1.jpg',
          'https://example.com/cat2.jpg',
        ]}
        ref={catInvasionRef}
      />
    </div>
  );
}

export default App;
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `count` | number | 10 | Number of cats to display |
| `minSize` | number | 30 | Minimum size of cats in pixels |
| `maxSize` | number | 150 | Maximum size of cats in pixels |
| `autoStart` | boolean | true | Whether to start the invasion automatically |
| `customImages` | string[] | [] | Array of custom image URLs to use instead of default cats |

## Methods

The following methods are available via ref:

- `start()` - Start the cat invasion
- `stop()` - Stop the cat invasion
- `toggle()` - Toggle the cat invasion on/off
- `isActive` - Boolean indicating if the invasion is active

## License

MIT
