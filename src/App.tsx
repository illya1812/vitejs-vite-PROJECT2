import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import heroImg from './assets/hero.png';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  const [animate, setAnimate] = useState(false);

  const handleClick = () => {
    setCount((prev) => prev + 1);
    setAnimate(true);
    setTimeout(() => setAnimate(false), 300);
  };

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="Hero" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>

        <h1 className="rotating-text">Мій перший проект React 🚀</h1>
        <h1>Ілля Шелестун</h1>
        
        <p>Edit <code>src/App.tsx</code> and save to test <code>HMR</code></p>

        <p className={`count ${animate ? 'bump' : ''}`}>Count is {count}</p>
        <button className="fancy-button" onClick={handleClick}>
          Натисни мене!
        </button>
      </section>
    </>
  );
}

export default App;
