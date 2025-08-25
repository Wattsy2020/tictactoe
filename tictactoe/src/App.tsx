import { useState } from "react";
import "./App.css";
import type { Piece } from "./types";
import { Cell } from "./Cell";

function App() {
  const [board, setBoard] = useState<(Piece | null)[][]>([
    [null, null, null],
    [null, null, null],
    [null, null, null],
  ]);

  const setCell = (row: number, col: number) => {
    if (board[row][col] !== null) return;

    const numExtraOs = board
      .flat()
      .reduce(
        (num, piece) => num + (piece === "O" ? 1 : piece === "X" ? -1 : 0),
        0
      );
    const nextPiece = numExtraOs === 0 ? "O" : "X";

    const newBoard = board.slice();
    newBoard[row][col] = nextPiece;
    setBoard(newBoard);
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        border: "2px solid black",
      }}
    >
      {board.map((row, rowNum) => (
        <div key={`board-row-${rowNum}`} style={{ display: "flex" }}>
          {row.map((cell, colNum) => (
            <Cell
              key={`board-cell-${rowNum}-${colNum}`}
              piece={cell}
              setCell={() => setCell(rowNum, colNum)}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export default App;
