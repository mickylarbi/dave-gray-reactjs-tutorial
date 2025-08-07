import logo from './logo.svg';
import './App.css';

function App() {

  const handleName = () => {
    const names = ['Bob', 'Kevin', 'Mike']
    const randomInt = Math.floor(Math.random() * 3)
    return names[randomInt]
  }

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to see what's changed.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
        <p>{handleName()}</p>
      </header>
    </div>
  );
}

export default App;
