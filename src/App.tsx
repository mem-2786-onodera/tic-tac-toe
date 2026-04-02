import { useState } from 'react'
import './App.css'

const BOARD_SIZE = 3;

const checkWonPlayer = (board: ("X" | "O" | null)[][]): "X" | "O" | null => {
  let winner: "X" | "O" | null = null;

  // 行チェック
  for (let i = 0; i < BOARD_SIZE; i++) {
    const row = board[i];
    if (row.every((v) => v && v === row[0])) {
      winner = row[0];
    }
  }

  // 列チェック
  for (let j = 0; j < BOARD_SIZE; j++) {
    const col = board.map((row) => row[j]);
    if (col.every((v) => v && v === col[0])) {
      winner = col[0];
    }
  }

  // 右斜め上チェック
  const upperRight: ("X" | "O" | null)[] = [];
  for (let i = 0; i < BOARD_SIZE; i++) {
    upperRight.push(board[i][(BOARD_SIZE - 1) - i]);
  }
  if (upperRight.every((v) => v && v === upperRight[0])) {
    winner = upperRight[0];
  }

  // 右斜め下チェック
  const lowerRight: ("X" | "O" | null)[] = [];
  for (let i = 0; i < BOARD_SIZE; i++) {
    lowerRight.push(board[i][i]);
  }
  if (lowerRight.every((v) => v && v === lowerRight[0])) {
    winner = lowerRight[0];
  }
  
  return winner || null;
}

type CellProps = {
  value: "X" | "O" | null;
  onClickCell: () => void;
};
function Cell({ value, onClickCell }: CellProps) {
  return (
    <button className='cell' onClick={onClickCell}>{ value }</button>
  );
}

type GameBoardProps = {
  nowPlayer: "X" | "O";
  board: ("X" | "O" | null)[][];
  updateHistory: (board: ("X" | "O" | null)[][]) => void
}
function GameBoard({ nowPlayer, board, updateHistory }: GameBoardProps) {
  const winner: "X" | "O" | null = checkWonPlayer(board);
  const onClickCell = (row: number, col: number): void => {
    if (board[row][col] || winner) {
      return;
    }

    const newData = [...board];
    newData[row] = [...board[row]];
    newData[row][col] = nowPlayer;

    updateHistory(newData);
  }

  const statusText = (): string => {
    if (winner) {
      return `winner ： ${winner}`
    }
    return `Next player ： ${nowPlayer === "O" ? "O" : "X"}`;
  }

  return (
    <>
      <div>{statusText()}</div>
      {
        board.map((row, rowIndex) => 
          <div key={rowIndex}>
            {row.map((value, colIndex) => <Cell key={colIndex} value={value} onClickCell={() => onClickCell(rowIndex, colIndex)} />)}
          </div>
        )
      }
    </>
  );
}
type History = {
  round: number;
  board: ("X" | "O" | null)[][];
};

function App() {
  const [history, setHistory] = useState<History[]>([{ round: 0, board: Array.from(new Array(BOARD_SIZE), () => new Array(BOARD_SIZE).fill(null)) }]);
  const [currentRound, setCurrentRound] = useState<number>(0);
  const currentBoard: ("X" | "O" | null)[][] = history[currentRound].board;
  const nowPlayer: "X" | "O" = currentRound % 2 === 0 ? "X" : "O";

  const updateHistory = (board: ("X" | "O" | null)[][]): void => {
    const newHistory = [...history.slice(0, currentRound + 1), { round: currentRound, board: board}];
    setHistory(newHistory);
    setCurrentRound(newHistory.length - 1);
  }

  const selectRound = (round: number): void => {
    setCurrentRound(round)
  }

  const roundList = history.map((_, index) => {
    return (
      <li key={index}>
        <button onClick={() => selectRound(index)}>
          {index ? `Go to move #${index}`: "Go to game start" }
        </button>
      </li>
    )
  })

  return (
    <>
      <GameBoard board={currentBoard} nowPlayer={nowPlayer} updateHistory={updateHistory} />
      <ol>
        {roundList}
      </ol>
    </>
  )
}

export default App
