import type { piece } from "./types";

export interface CellProps {
  piece: piece | null;
}

export function Cell({ piece }: CellProps) {
  return (
    <div
      style={{
        padding: "8px",
        fontSize: "24px",
        border: "2px solid black",
        width: "32px",
      }}
    >
      {piece ?? " "}
    </div>
  );
}
