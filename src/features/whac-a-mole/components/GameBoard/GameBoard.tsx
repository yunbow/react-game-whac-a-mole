import { HoleWithMole } from '../HoleWithMole';
import { MoleState, HoleId } from '../../types';
import styles from './GameBoard.module.css';

interface GameBoardProps {
  moles: MoleState[];
  onMoleClick: (holeId: HoleId) => void;
}

export const GameBoard = ({ moles, onMoleClick }: GameBoardProps) => {
  return (
    <div className={styles.gameBoard}>
      {moles.map((mole, index) => (
        <HoleWithMole
          key={index}
          holeId={index as HoleId}
          mole={mole}
          onMoleClick={onMoleClick}
        />
      ))}
    </div>
  );
};