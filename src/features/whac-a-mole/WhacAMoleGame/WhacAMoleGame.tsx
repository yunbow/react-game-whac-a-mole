import { useWhacAMole } from '../useWhacAMole';
import { GameInfo, GameBoard } from '../components';
import styles from './WhacAMoleGame.module.css';

export const WhacAMoleGame = () => {
  const { gameState, moles, startGame, whackMole } = useWhacAMole();

  return (
    <div className={styles.gameContainer}>
      <GameInfo gameState={gameState} onStartGame={startGame} />
      <GameBoard moles={moles} onMoleClick={whackMole} />
    </div>
  );
};