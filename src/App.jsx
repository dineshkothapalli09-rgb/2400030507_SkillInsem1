import React, { useState } from 'react';
import './App.css';

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <div className="counter">
            <button onClick={() => setCount(count - 1)}>-</button>
            <span className="count-display">{count}</span>
            <button onClick={() => setCount(count + 1)}>+</button>
        </div>
    );
}

function App() {
    return (
        <div className="App">
            <h1>Counter App</h1>
            <Counter />
        </div>
    );
}

export default App;