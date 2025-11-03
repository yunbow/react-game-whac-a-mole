import { useState, useCallback, useRef } from 'react';
import { GameState, MoleState, HoleId } from './types';
import { GAME_CONFIG } from '../../Config';

export const useWhacAMole = () => {
  const [gameState, setGameState] = useState<GameState>({
    score: 0,
    timeLeft: GAME_CONFIG.GAME_TIME,
    isPlaying: false,
  });

  const [moles, setMoles] = useState<MoleState[]>(
    Array(9).fill({ isActive: false, isWhacked: false })
  );

  const gameTimerRef = useRef<NodeJS.Timeout>();
  const moleTimerRef = useRef<NodeJS.Timeout>();
  const lastHoleRef = useRef<HoleId>();
  const isPlayingRef = useRef<boolean>(false);

  const randomHole = useCallback((): HoleId => {
    const index = Math.floor(Math.random() * 9) as HoleId;
    if (index === lastHoleRef.current) {
      return randomHole();
    }
    lastHoleRef.current = index;
    return index;
  }, []);

  const randomTime = useCallback((min: number, max: number): number => {
    return Math.floor(Math.random() * (max - min + 1) + min);
  }, []);

  const showMole = useCallback(() => {
    if (!isPlayingRef.current) return;

    const time = randomTime(GAME_CONFIG.MIN_SHOW_TIME, GAME_CONFIG.MAX_SHOW_TIME);
    const holeIndex = randomHole();

    setMoles(prev => {
      const newMoles = [...prev];
      newMoles[holeIndex] = { isActive: true, isWhacked: false };
      return newMoles;
    });

    moleTimerRef.current = setTimeout(() => {
      setMoles(prev => {
        const newMoles = [...prev];
        newMoles[holeIndex] = { isActive: false, isWhacked: false };
        return newMoles;
      });
      showMole();
    }, time);
  }, [randomTime, randomHole]);

  const startGame = useCallback(() => {
    if (isPlayingRef.current) return;

    isPlayingRef.current = true;

    setGameState({
      score: 0,
      timeLeft: GAME_CONFIG.GAME_TIME,
      isPlaying: true,
    });

    setMoles(Array(9).fill({ isActive: false, isWhacked: false }));

    showMole();

    gameTimerRef.current = setInterval(() => {
      setGameState(prev => {
        const newTimeLeft = prev.timeLeft - 1;
        if (newTimeLeft <= 0) {
          return { ...prev, timeLeft: 0, isPlaying: false };
        }
        return { ...prev, timeLeft: newTimeLeft };
      });
    }, 1000);
  }, [showMole]);

  const endGame = useCallback(() => {
    isPlayingRef.current = false;

    if (gameTimerRef.current) clearInterval(gameTimerRef.current);
    if (moleTimerRef.current) clearTimeout(moleTimerRef.current);

    setGameState(prev => ({ ...prev, isPlaying: false }));
    setMoles(Array(9).fill({ isActive: false, isWhacked: false }));
  }, []);

  const whackMole = useCallback((holeIndex: HoleId) => {
    if (!isPlayingRef.current || !moles[holeIndex].isActive) return;

    setGameState(prev => ({ ...prev, score: prev.score + 1 }));

    setMoles(prev => {
      const newMoles = [...prev];
      newMoles[holeIndex] = { isActive: false, isWhacked: true };
      return newMoles;
    });

    setTimeout(() => {
      setMoles(prev => {
        const newMoles = [...prev];
        newMoles[holeIndex] = { isActive: false, isWhacked: false };
        return newMoles;
      });
    }, GAME_CONFIG.WHACK_ANIMATION_TIME);
  }, [moles]);

  // Auto end game when time is up
  if (gameState.timeLeft === 0 && gameState.isPlaying) {
    endGame();
    alert(`ゲーム終了！あなたのスコアは ${gameState.score} 点です！`);
  }

  return {
    gameState,
    moles,
    startGame,
    whackMole,
  };
};