import React, { useState, useEffect, useCallback } from 'react';
import { useInterval } from '../hooks/useInterval';

const GRID_SIZE = 20;

type Point = { x: number; y: number };

const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 }; // UP

export function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [dir, setDir] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 15, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isStarted, setIsStarted] = useState(false);
  const [speed, setSpeed] = useState<number | null>(null);

  // Use ref to prevent rapid double-key presses resulting in suicide
  const currentDirRef = React.useRef(INITIAL_DIRECTION);

  const startGame = () => {
    setSnake(INITIAL_SNAKE);
    setDir(INITIAL_DIRECTION);
    currentDirRef.current = INITIAL_DIRECTION;
    setFood({ x: Math.floor(Math.random() * GRID_SIZE), y: Math.floor(Math.random() * GRID_SIZE) });
    setGameOver(false);
    setScore(0);
    setIsStarted(true);
    setSpeed(150);
  };

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      // Prevent scrolling when playing
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
      }

      if (!isStarted || gameOver) return;

      const currentDir = currentDirRef.current;
      switch (e.key) {
        case 'ArrowUp':
          if (currentDir.y !== 1) {
            setDir({ x: 0, y: -1 });
            currentDirRef.current = { x: 0, y: -1 };
          }
          break;
        case 'ArrowDown':
          if (currentDir.y !== -1) {
            setDir({ x: 0, y: 1 });
            currentDirRef.current = { x: 0, y: 1 };
          }
          break;
        case 'ArrowLeft':
          if (currentDir.x !== 1) {
            setDir({ x: -1, y: 0 });
            currentDirRef.current = { x: -1, y: 0 };
          }
          break;
        case 'ArrowRight':
          if (currentDir.x !== -1) {
            setDir({ x: 1, y: 0 });
            currentDirRef.current = { x: 1, y: 0 };
          }
          break;
      }
    },
    [isStarted, gameOver]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const moveSnake = () => {
    if (!isStarted || gameOver) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = { x: head.x + dir.x, y: head.y + dir.y };

      // Wall collision
      if (
        newHead.x < 0 ||
        newHead.x >= GRID_SIZE ||
        newHead.y < 0 ||
        newHead.y >= GRID_SIZE
      ) {
        setGameOver(true);
        setSpeed(null);
        return prevSnake;
      }

      // Self collision
      if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        setSpeed(null);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => s + 10);
        setSpeed((prev) => (prev ? Math.max(50, prev - 2) : prev));
        
        // Spawn new food not on snake
        let newFood;
        while (true) {
          newFood = {
            x: Math.floor(Math.random() * GRID_SIZE),
            y: Math.floor(Math.random() * GRID_SIZE),
          };
          const onSnake = newSnake.some((s) => s.x === newFood.x && s.y === newFood.y);
          if (!onSnake) break;
        }
        setFood(newFood);
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  };

  useInterval(moveSnake, speed);

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex w-full justify-between items-end">
        <div className="text-cyan-400 font-mono text-xl neon-text-cyan">SCORE: {score}</div>
        {!isStarted && !gameOver && (
          <div className="text-pink-400 font-mono animate-pulse">PRESS START</div>
        )}
        {gameOver && (
          <div className="text-red-500 font-mono font-bold animate-pulse neon-text">GAME OVER</div>
        )}
      </div>

      <div 
        className="relative bg-slate-900/80 border-2 border-cyan-500 neon-box-cyan rounded-md overflow-hidden flex items-center justify-center p-1"
        style={{ width: 'min(90vw, 400px)', height: 'min(90vw, 400px)' }}
      >
        <div 
          className="w-full h-full grid"
          style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`, gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)` }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            const isHead = snake[0].x === x && snake[0].y === y;
            const isSnake = snake.some((segment) => segment.x === x && segment.y === y);
            const isFood = food.x === x && food.y === y;

            return (
              <div
                key={i}
                className={`w-full h-full rounded-sm ${
                  isHead ? 'bg-green-300 shadow-[0_0_10px_#4ade80] z-10' 
                  : isSnake ? 'bg-green-500 shadow-[0_0_5px_#22c55e]' 
                  : isFood ? 'bg-pink-500 shadow-[0_0_15px_#ec4899] animate-bounce' 
                  : 'bg-transparent border border-white/5'
                }`}
              />
            );
          })}
        </div>

        {(!isStarted || gameOver) && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center">
            <button
              onClick={startGame}
              className="px-8 py-3 bg-cyan-600/20 text-cyan-400 border border-cyan-400 rounded hover:bg-cyan-500 hover:text-white transition-all neon-text-cyan hover:shadow-[0_0_20px_#22d3ee] font-mono text-xl tracking-widest"
            >
              {gameOver ? 'RETRY' : 'START PLAYING'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
