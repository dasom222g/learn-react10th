import Counter from "./components/Counter";
import GameCard from "./components/GameCard";
import Greeting from "./components/Greeting";

function App() {
  return (
    <div className="App">
      <GameCard />
      <GameCard />
      <GameCard />
      <GameCard />

      <Greeting />

      <Counter />
    </div>
  );
}

export default App;
