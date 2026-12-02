import Counter from "./components/Counter";
import GameCard from "./components/GameCard";
import Greeting from "./components/Greeting";

function App() {
  // logic
  const handleDuo = (data1, data2) => {
    console.log(`${data1}님(${data2} 등급)에게 듀오 신청을 보냈어요!`);
  };
  // view
  return (
    <div className="App">
      <GameCard
        playerName={"윤석우"}
        level={25}
        tierName={"💎 다이아몬드"}
        tier={"diamond"}
        onDuo={handleDuo}
      />
      {/* 미션: 실버, 골드, 챌린저 등급으로 props 보내기*/}
      <GameCard
        playerName={"이지혁"}
        level={3}
        tier={"silver"}
        tierName={"🥈 실버"}
        onDuo={handleDuo}
      />
      <GameCard
        playerName={"김민영"}
        level={12}
        tier={"gold"}
        tierName={"🥇 골드"}
        onDuo={handleDuo}
      />
      <GameCard level={100} tierName={"👑 챌린저"} onDuo={handleDuo} />

      <Greeting />

      <Counter />
    </div>
  );
}

export default App;
