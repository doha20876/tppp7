import './App.css';

import JSXDemo from './JSXDemo';
import ButtonWithLogging from './ButtonWithLogging';
import DataLoader from './DataLoader';
import Counter from './Counter';

function App() {
  return (
    <div className="App">

      <h1>TP JSX et Composition</h1>

      <hr />

      <JSXDemo />

      <hr />

      <ButtonWithLogging label="Cliquer ici" />

      <hr />

      <DataLoader
        render={(data) => (
          <ul>
            {data.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        )}
      />

      <hr />

      <Counter />

    </div>
  );
}

export default App;