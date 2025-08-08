import { useState } from "react";


function App() {
  const [color, setColor] = useState(undefined)

  const handleOnChanged = (text) => {
    setColor(text.trim().toLowerCase() ?? undefined)
  }

  return (
    <div className="App">
      <main >
        <div className="color-square" style={{ backgroundColor: color }}>
          {color ?? 'Empty value'}
        </div>
        <input type="text" placeholder="Add color name" onChange={(e) => handleOnChanged(e.target.value)} />
      </main>
    </div>
  );
}

export default App;
