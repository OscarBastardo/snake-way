import { create } from 'zustand';

export const playerState = { y: 0.5, scaleY: 1 };

interface GameState {
  score: number;
  speed: number;
  lane: number; // -1, 0, 1
  isJumping: boolean;
  isSliding: boolean;
  gameOver: boolean;
  gameStarted: boolean;
  isPaused: boolean;
  setLane: (lane: number) => void;
  jump: () => void;
  slide: () => void;
  endJump: () => void;
  endSlide: () => void;
  increaseScore: (amount: number) => void;
  setGameOver: (isOver: boolean) => void;
  togglePause: () => void;
  startGame: () => void;
  resetGame: () => void;
}

export const useGameStore = create<GameState>((set) => ({
  score: 0,
  speed: 20,
  lane: 0,
  isJumping: false,
  isSliding: false,
  gameOver: false,
  gameStarted: false,
  isPaused: false,
  setLane: (lane) => set({ lane: Math.max(-1, Math.min(1, lane)) }),
  jump: () => set({ isJumping: true, isSliding: false }),
  slide: () => set({ isSliding: true, isJumping: false }),
  endJump: () => set({ isJumping: false }),
  endSlide: () => set({ isSliding: false }),
  increaseScore: (amount) => set((state) => ({ score: state.score + amount, speed: Math.min(60, state.speed + 0.025) })),
  setGameOver: (isOver) => set({ gameOver: isOver }),
  togglePause: () => set((state) => ({ isPaused: !state.isPaused })),
  startGame: () => set({ gameStarted: true, gameOver: false, isPaused: false, score: 0, speed: 20, lane: 0, isJumping: false, isSliding: false }),
  resetGame: () => set({ gameStarted: false, gameOver: false, isPaused: false, score: 0, speed: 20, lane: 0 }),
}));
