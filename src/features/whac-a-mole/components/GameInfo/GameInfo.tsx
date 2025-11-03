import { Text } from '../../../../components/Text';
import { Button } from '../../../../components/Button';
import { GameState } from '../../types';
import styles from './GameInfo.module.css';

interface GameInfoProps {
  gameState: GameState;
  onStartGame: () => void;
}

export const GameInfo = ({ gameState, onStartGame }: GameInfoProps) => {
  return (
    <div className={styles.gameInfo}>
      <Text variant="title">もぐらたたきゲーム</Text>
      <div className={styles.scoreContainer}>
        <Text variant="score">スコア: </Text>
        <Text variant="score">{gameState.score}</Text>
      </div>
      <div className={styles.timeContainer}>
        <Text variant="time">残り時間: </Text>
        <Text variant="time">{gameState.timeLeft}</Text>
        <Text variant="time">秒</Text>
      </div>
      <Button onClick={onStartGame} disabled={gameState.isPlaying}>
        {gameState.isPlaying ? 'ゲーム中...' : 'ゲームスタート'}
      </Button>
    </div>
  );
};