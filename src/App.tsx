import { useState } from 'react';
import './App.css';
import { Cell } from './Cell';
import {
    type Board,
    getCurrentPiece,
    getEmptyBoard,
    getGameStatus,
    getNextPiece,
} from './board';

export function App() {
    const [board, setBoard] = useState<Board>(getEmptyBoard());

    const currentPiece = getCurrentPiece(board);
    const nextPiece = getNextPiece(currentPiece);
    const gameStatus = getGameStatus(board);

    const setCell = (row: number, col: number) => {
        if (gameStatus !== 'InProgress' || board[row][col] !== null) return;

        const newBoard = structuredClone(board);
        newBoard[row][col] = nextPiece;
        setBoard(newBoard);
    };

    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
            }}
        >
            {gameStatus !== 'InProgress' && (
                <div style={{ paddingBottom: '16px' }}>
                    <h1>
                        {gameStatus === 'Won'
                            ? `${currentPiece} won the Game!`
                            : 'Tie'}
                    </h1>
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
                    display: 'flex',
                    flexDirection: 'column',
                    border: '2px solid black',
                    width: '120px',
                }}
            >
                {board.map((row, rowNum) => (
                    <div
                        key={`board-row-${rowNum}`}
                        style={{ display: 'flex' }}
                    >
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
