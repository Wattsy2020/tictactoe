import { useState } from "react";
import "./App.css";
import type { piece } from "./types";
import { Cell } from "./Cell";

function App() {
  const [board, setBoard] = useState<(piece | null)[][]>([
    ["O", "O", null],
    ["O", "O", "O"],
    ["O", "X", "O"],
  ]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        border: "2px solid black",
      }}
    >
      {board.map((row) => (
        <div style={{ display: "flex" }}>
          {row.map((cell) => (
            <Cell piece={cell} />
          ))}
        </div>
      ))}
    </div>
  );
}

export default App;
