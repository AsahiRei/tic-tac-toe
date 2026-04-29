import { useState } from "react";

type Player = "X" | "O";
type Cell = Player | null;

export default function App() {
  const [board, setBoard] = useState<Cell[]>(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true);

  const winner = calculateWinner(board);
  const isDraw = !winner && board.every((c) => c !== null);

  function handleClick(index: number) {
    if (board[index] || winner) return;
    const newBoard = [...board];
    newBoard[index] = isXTurn ? "X" : "O";
    setBoard(newBoard);
    setIsXTurn(!isXTurn);
  }
  function resetGame() {
    setBoard(Array(9).fill(null));
    setIsXTurn(true);
  }
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      <div className="text-center py-8">
        <h1 className="text-3xl font-bold mb-4">Tic Tac Toe</h1>
        <p>Created by Arn Christian S. Rosales</p>
      </div>
      <div className="flex-1 flex items-center justify-center flex-col">
        <div className="mb-4 text-lg font-semibold">
          {winner
            ? `Winner: ${winner}`
            : isDraw
              ? "Draw!"
              : `Turn: ${isXTurn ? "X" : "O"}`}
        </div>
        <div className="grid grid-cols-3 gap-2">
          {board.map((cell, i) => (
            <button
              key={i}
              onClick={() => handleClick(i)}
              className="w-24 h-24 bg-gray-800 hover:bg-gray-700 rounded-xl text-3xl font-bold flex items-center justify-center transition"
            >
              {cell}
            </button>
          ))}
        </div>

        <button
          onClick={resetGame}
          className="mt-6 px-6 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg font-semibold transition"
        >
          Reset
        </button>
      </div>
      <div className="py-4 text-center">
        <p>&copy; {new Date().getFullYear()} ArnDev. All rights reserved.</p>
      </div>
    </div>
  );
}

function calculateWinner(board: Cell[]): Player | null {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6],
  ];

  for (const [a, b, c] of lines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }

  return null;
}
