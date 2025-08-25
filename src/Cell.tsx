import type { Piece } from './board';

export interface CellProps {
    piece: Piece | null;
    setCell: () => void;
}

export function Cell({ piece, setCell }: CellProps) {
    return (
        <div
            style={{
                fontSize: '24px',
                border: '2px solid black',
                width: '36px',
                height: '36px',
            }}
            onClick={setCell}
        >
            {piece ?? ' '}
        </div>
    );
}
