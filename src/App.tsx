import GameView from "./GameView.tsx";
import styled from "styled-components";

const AppContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
`;

function App() {
  return (
      <AppContainer>
        <h1>Cell Game</h1>
        <GameView width={512} height={512} />
      </AppContainer>
  );
}

export default App
