import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

const SOLVED = [0, 1, 2, 3, 4, 5, 6, 7, 8];
const CONFETTI_COLORS = ['#E66A42', '#171717', '#B9B5AA', '#F59E0B', '#FFFFFF'];

function getNeighbors(idx) {
  const row = Math.floor(idx / 3);
  const col = idx % 3;
  const neighbors = [];
  if (row > 0) neighbors.push(idx - 3);
  if (row < 2) neighbors.push(idx + 3);
  if (col > 0) neighbors.push(idx - 1);
  if (col < 2) neighbors.push(idx + 1);
  return neighbors;
}

function createShuffledBoard() {
  const board = [...SOLVED];
  let emptyIdx = 8;
  let prevIdx = -1;

  for (let i = 0; i < 8; i++) {
    const neighbors = getNeighbors(emptyIdx).filter((n) => n !== prevIdx);
    const nextIdx = neighbors[Math.floor(Math.random() * neighbors.length)];
    [board[emptyIdx], board[nextIdx]] = [board[nextIdx], board[emptyIdx]];
    prevIdx = emptyIdx;
    emptyIdx = nextIdx;
  }

  // Ensure it's not accidentally solved
  if (board.every((v, i) => v === i)) {
    [board[7], board[8]] = [board[8], board[7]];
  }
  return board;
}

export default function PortraitPuzzle() {
  const [board, setBoard] = useState(() => createShuffledBoard());
  const [solved, setSolved] = useState(false);
  const [moves, setMoves] = useState(0);

  const checkSolved = useCallback((nextBoard) => {
    return nextBoard.every((val, idx) => val === idx);
  }, []);

  const handleTileClick = (index) => {
    if (solved) return;
    const emptyIdx = board.indexOf(8);
    const neighbors = getNeighbors(emptyIdx);
    if (!neighbors.includes(index)) return;

    const nextBoard = [...board];
    [nextBoard[emptyIdx], nextBoard[index]] = [
      nextBoard[index],
      nextBoard[emptyIdx],
    ];
    setBoard(nextBoard);
    setMoves((m) => m + 1);

    if (checkSolved(nextBoard)) {
      setSolved(true);
    }
  };

  const handleReset = () => {
    setBoard(createShuffledBoard());
    setSolved(false);
    setMoves(0);
  };

  useEffect(() => {
    if (checkSolved(board)) {
      setSolved(true);
    }
  }, [board, checkSolved]);

  return (
    <div className="relative">
      {/* Puzzle Grid Container */}
      <motion.div
        animate={
          solved
            ? { scale: [1, 1.04, 1], transition: { duration: 0.45 } }
            : { scale: 1 }
        }
        className="relative rounded-2xl overflow-hidden bg-white border border-[#E8E5DF] aspect-[4/3.4] shadow-[0_14px_40px_rgba(23,23,23,0.05)] p-1.5"
      >
        <div className="grid grid-cols-3 grid-rows-3 gap-1 w-full h-full rounded-xl overflow-hidden">
          {board.map((tileValue, posIndex) => {
            const isEmpty = tileValue === 8 && !solved;
            const row = Math.floor(tileValue / 3);
            const col = tileValue % 3;

            return (
              <motion.button
                key={tileValue}
                layout
                type="button"
                onClick={() => handleTileClick(posIndex)}
                disabled={isEmpty || solved}
                transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                whileHover={!isEmpty && !solved ? { scale: 0.97 } : undefined}
                whileTap={!isEmpty && !solved ? { scale: 0.94 } : undefined}
                className={`relative w-full h-full overflow-hidden rounded-md ${
                  isEmpty
                    ? 'bg-[#F8F7F3] border border-dashed border-[#B9B5AA]/70 cursor-default'
                    : solved
                    ? 'cursor-default'
                    : 'cursor-pointer hover:ring-2 hover:ring-[#E66A42] transition-shadow'
                }`}
                style={
                  !isEmpty
                    ? {
                        backgroundImage: 'url(/assets/portrait.jpg)',
                        backgroundSize: '300% 300%',
                        backgroundPosition: `${col * 50}% ${row * 50}%`,
                      }
                    : undefined
                }
                aria-label={
                  isEmpty ? 'Empty puzzle slot' : `Puzzle tile ${tileValue + 1}`
                }
              />
            );
          })}
        </div>

        {/* Boom + Confetti Celebration Overlay */}
        <AnimatePresence>
          {solved && (
            <>
              {/* Boom Flash */}
              <motion.div
                initial={{ opacity: 0.7, scale: 0.6 }}
                animate={{ opacity: 0, scale: 1.5 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="absolute inset-0 bg-[#E66A42]/25 rounded-2xl pointer-events-none"
              />

              {/* Confetti Particles */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {Array.from({ length: 24 }).map((_, i) => {
                  const angle = (i / 24) * Math.PI * 2;
                  const dist = 90 + (i % 3) * 45;
                  return (
                    <motion.span
                      key={i}
                      initial={{
                        x: '50%',
                        y: '50%',
                        scale: 0,
                        opacity: 1,
                      }}
                      animate={{
                        x: `calc(50% + ${Math.cos(angle) * dist}px)`,
                        y: `calc(50% + ${Math.sin(angle) * dist}px)`,
                        scale: [0, 1.2, 0.8],
                        opacity: [1, 1, 0],
                        rotate: i * 45,
                      }}
                      transition={{ duration: 1.1, ease: 'easeOut' }}
                      style={{
                        backgroundColor:
                          CONFETTI_COLORS[i % CONFETTI_COLORS.length],
                      }}
                      className="absolute w-2.5 h-2.5 rounded-sm"
                    />
                  );
                })}
              </div>

              {/* Victory Badge */}
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.15, type: 'spring', stiffness: 260 }}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-[#171717] text-white text-xs font-medium px-4 py-2 rounded-full shadow-lg flex items-center gap-2 whitespace-nowrap"
              >
                <span>Puzzle Solved in {moves} moves!</span>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Reset Button & Moves Counter */}
      <div className="mt-3.5 flex items-center justify-between px-1">
        <span className="text-xs text-[#77746E]">
          {solved ? 'Portrait reconstructed!' : `Slide tiles to solve • ${moves} moves`}
        </span>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#171717] hover:text-[#E66A42] bg-white border border-[#E8E5DF] hover:border-[#E66A42] px-3.5 py-1.5 rounded-full transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
}
