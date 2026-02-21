import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  const increment = (): void => {
    setCount(count + 1);
  };

  return (
    <div className="App">
      <h1>React+TypeScript - 2500032607 - Mehul G</h1>
      <h2>Counter: {count}</h2>
      <button onClick={increment}>Increment</button>
    
    </div>
  );
}

export default App
