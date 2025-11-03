export interface GameState {
  score: number;
  timeLeft: number;
  isPlaying: boolean;
}

export interface MoleState {
  isActive: boolean;
  isWhacked: boolean;
}

export type HoleId = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;