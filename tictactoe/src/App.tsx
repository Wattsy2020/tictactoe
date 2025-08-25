import { useState } from "react";
import "./App.css";
import type { Piece } from "./types";
import { Cell } from "./Cell";

type Board = (Piece | null)[][];

/**
 * Use this to get a copy of the empty board
 * So that changes to the board don't affect any future empty boards
 */
const getEmptyBoard = (): Board => [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

const range = (numItems: number) => [...Array(numItems).keys()];

const getCols = (board: Board) =>
  range(board.length).map((colNum) => board.map((row) => row[colNum]));

const getDiagonals = (board: Board) => [
  range(board.length).map((cellNum) => board[cellNum][cellNum]),
  range(board.length).map(
    (cellNum) => board[cellNum][board.length - cellNum - 1]
  ),
];

const groupIsWon = (group: (Piece | null)[]): boolean =>
  !!group[0] && group.every((piece) => piece === group[0]);

/** The game is one if there are three of the same pieces in a row */
const boardIsWon = (board: Board): boolean =>
  board.some(groupIsWon) ||
  getCols(board).some(groupIsWon) ||
  getDiagonals(board).some(groupIsWon);

function App() {
  const [board, setBoard] = useState<Board>(getEmptyBoard());

  const numExtraOs = board
    .flat()
    .reduce(
      (num, piece) => num + (piece === "O" ? 1 : piece === "X" ? -1 : 0),
      0
    );
  const currentPiece = numExtraOs === 0 ? "X" : "O";
  const nextPiece = currentPiece === "X" ? "O" : "X";
  const isWon = boardIsWon(board);

  const setCell = (row: number, col: number) => {
    if (isWon || board[row][col] !== null) return;

    const newBoard = board.slice();
    newBoard[row][col] = nextPiece;
    setBoard(newBoard);
  };

  return (
    <div
      style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
    >
      {isWon && (
        <div style={{ paddingBottom: "16px" }}>
          <h1>{currentPiece} won the Game!</h1>
          <button
            onClick={() => {
              setBoard(getEmptyBoard());
            }}
          >
            New Game
          </button>
        </div>
      )}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          border: "2px solid black",
          width: "120px",
        }}
      >
        {board.map((row, rowNum) => (
          <div key={`board-row-${rowNum}`} style={{ display: "flex" }}>
            {row.map((cell, colNum) => (
              <Cell
                key={`board-cell-${rowNum}-${colNum}`}
                piece={cell}
                setCell={() => {
                  setCell(rowNum, colNum);
                }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
