import { useGameStore } from '../store';
import { useEffect } from 'react';
import { Pause, Play } from 'lucide-react';

export function UI() {
  const { score, gameOver, gameStarted, startGame, increaseScore, speed, isPaused, togglePause } = useGameStore();

  useEffect(() => {
    let interval: number;
    if (gameStarted && !gameOver && !isPaused) {
      interval = window.setInterval(() => {
        increaseScore(Math.floor(speed / 10));
      }, 100);
    }
    return () => clearInterval(interval);
  }, [gameStarted, gameOver, speed, increaseScore, isPaused]);

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-4 font-sans select-none">
      {gameStarted && (
        <div className="flex justify-between items-start">
          <div className="text-3xl font-black text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
            SCORE: {score}
          </div>
          {!gameOver && (
            <button
              onClick={togglePause}
              className="pointer-events-auto bg-white/20 hover:bg-white/40 backdrop-blur-md p-3 rounded-full text-white transition-colors border border-white/30 shadow-lg"
            >
              {isPaused ? <Play size={28} fill="currentColor" /> : <Pause size={28} fill="currentColor" />}
            </button>
          )}
        </div>
      )}

      {isPaused && !gameOver && gameStarted && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 pointer-events-auto backdrop-blur-sm">
          <div className="bg-white/90 p-8 rounded-3xl text-center max-w-sm w-full shadow-2xl border-4 border-orange-500">
            <h1 className="text-5xl font-black mb-2 text-orange-600 uppercase tracking-wider">Paused</h1>
            <p className="text-gray-500 font-medium mb-6">Press 'P' or 'ESC' to resume</p>
            <button
              onClick={togglePause}
              className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-black py-4 px-8 rounded-full text-xl w-full transition-transform active:scale-95 shadow-lg uppercase tracking-wide"
            >
              Resume
            </button>
          </div>
        </div>
      )}

      {!gameStarted && !gameOver && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 pointer-events-auto backdrop-blur-sm">
          <div className="bg-white/90 p-8 rounded-3xl text-center max-w-sm w-full shadow-2xl border-4 border-orange-500">
            <h1 className="text-4xl font-black mb-2 text-orange-600 uppercase tracking-wider">Snake Way</h1>
            <h2 className="text-2xl font-bold mb-6 text-orange-400 uppercase">Runner</h2>
            <div className="mb-8 text-gray-700 font-medium space-y-2">
              <p>← / → Swipe Left/Right to dodge</p>
              <p>↑ Swipe Up to jump</p>
              <p>↓ Swipe Down to slide</p>
              <p className="text-sm text-gray-500 mt-4">Press 'P' or 'ESC' to pause</p>
            </div>
            <button
              onClick={startGame}
              className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-black py-4 px-8 rounded-full text-xl w-full transition-transform active:scale-95 shadow-lg uppercase tracking-wide"
            >
              Start Running
            </button>
          </div>
        </div>
      )}

      {gameOver && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/70 pointer-events-auto backdrop-blur-sm">
          <div className="bg-white/90 p-8 rounded-3xl text-center max-w-sm w-full shadow-2xl border-4 border-red-500">
            <h1 className="text-5xl font-black mb-2 text-red-600 uppercase">Game Over!</h1>
            <p className="text-2xl mb-8 text-gray-800 font-bold">Final Score: <span className="text-orange-600">{score}</span></p>
            <button
              onClick={startGame}
              className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-black py-4 px-8 rounded-full text-xl w-full transition-transform active:scale-95 shadow-lg uppercase tracking-wide"
            >
              Play Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
