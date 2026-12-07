import { useState } from 'react';
import './App.css';

function App() {
  // State untuk menyimpan angka (counter)
  const [count, setCount] = useState(0);

  return (
    <div className="App">
      <h1>Latihan React - Counter</h1>
      
      <div className="card">
       <h2 style={{ color: '#333' }}>Nilai Saat Ini: {count}</h2>
        
        <button onClick={() => setCount(count + 1)}>
          Tambah (+1)
        </button>
        
        <button onClick={() => setCount(count - 1)}>
          Kurang (-1)
        </button>
        
        <button onClick={() => setCount(0)}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;