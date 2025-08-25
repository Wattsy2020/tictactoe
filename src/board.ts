import { range } from './utils';

export type Piece = 'O' | 'X';

type PieceGroup = (Piece | null)[];

export type Board = PieceGroup[];

export type GameStatus = 'Won' | 'Tie' | 'InProgress';

/**
 * Create a new empty board
 * Always create a new empty board,
 * so that changes to the board don't affect any future empty boards
 */
export const getEmptyBoard = (): Board => [
    [null, null, null],
    [null, null, null],
    [null, null, null],
];

const getCols = (board: Board) =>
    range(board.length).map((colNum) => board.map((row) => row[colNum]));

const getDiagonals = (board: Board) => [
    range(board.length).map((cellNum) => board[cellNum][cellNum]),
    range(board.length).map(
        (cellNum) => board[cellNum][board.length - cellNum - 1],
    ),
];

const groupIsWon = (group: PieceGroup): boolean =>
    !!group[0] && group.every((piece) => piece === group[0]);

/** The game is won if there are three of the same pieces in a row */
const boardIsWon = (board: Board): boolean =>
    board.some(groupIsWon) ||
    getCols(board).some(groupIsWon) ||
    getDiagonals(board).some(groupIsWon);

export const getGameStatus = (board: Board): GameStatus =>
    boardIsWon(board)
        ? 'Won'
        : board.flat().every((piece) => piece !== null)
          ? 'Tie'
          : 'InProgress';

/** Get the piece that was placed last move */
export const getCurrentPiece = (board: Board): Piece => {
    const numExtraOs = board
        .flat()
        .reduce(
            (num, piece) => num + (piece === 'O' ? 1 : piece === 'X' ? -1 : 0),
            0,
        );
    return numExtraOs === 0 ? 'X' : 'O';
};

/** Get the next piece to be played after the provided piece */
export const getNextPiece = (piece: Piece): Piece =>
    piece === 'X' ? 'O' : 'X';
