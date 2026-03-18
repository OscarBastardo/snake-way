import { useEffect, useRef } from 'react';
import { useGameStore } from '../store';

export function Controls() {
  const { setLane, jump, slide, gameStarted, gameOver } = useGameStore();
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!gameStarted || gameOver) return;
      const state = useGameStore.getState();

      if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
        state.togglePause();
        return;
      }

      if (state.isPaused) return;

      const currentLane = state.lane;
      switch (e.key) {
        case 'ArrowLeft':
        case 'a':
          setLane(currentLane - 1);
          break;
        case 'ArrowRight':
        case 'd':
          setLane(currentLane + 1);
          break;
        case 'ArrowUp':
        case 'w':
          jump();
          break;
        case 'ArrowDown':
        case 's':
          slide();
          break;
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStart.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      };
    };

    const handleTouchMove = (e: TouchEvent) => {
      const state = useGameStore.getState();
      if (!touchStart.current || !gameStarted || gameOver || state.isPaused) return;

      const touchEnd = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      };

      const dx = touchEnd.x - touchStart.current.x;
      const dy = touchEnd.y - touchStart.current.y;

      if (Math.abs(dx) > 30 || Math.abs(dy) > 30) {
        if (Math.abs(dx) > Math.abs(dy)) {
          // Horizontal swipe
          const currentLane = useGameStore.getState().lane;
          if (dx > 0) {
            setLane(currentLane + 1);
          } else {
            setLane(currentLane - 1);
          }
        } else {
          // Vertical swipe
          if (dy > 0) {
            slide();
          } else {
            jump();
          }
        }
        touchStart.current = null; // Reset to prevent multiple triggers
      }
    };

    const handleTouchEnd = () => {
      touchStart.current = null;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('touchstart', handleTouchStart, { passive: false });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('touchend', handleTouchEnd);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [setLane, jump, slide, gameStarted, gameOver]);

  return null;
}
