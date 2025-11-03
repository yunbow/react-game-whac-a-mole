import { Hole } from '../Hole';
import { Mole } from '../Mole';
import { MoleState, HoleId } from '../../types';

interface HoleWithMoleProps {
  holeId: HoleId;
  mole: MoleState;
  onMoleClick: (holeId: HoleId) => void;
}

export const HoleWithMole = ({ holeId, mole, onMoleClick }: HoleWithMoleProps) => {
  return (
    <Hole>
      <Mole
        isActive={mole.isActive}
        isWhacked={mole.isWhacked}
        onClick={() => onMoleClick(holeId)}
      />
    </Hole>
  );
};