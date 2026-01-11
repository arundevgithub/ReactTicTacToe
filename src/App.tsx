import { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';

type SquareValue = 'X' | 'O' | null;

interface SquareProps {
	value: SquareValue;
	onClick: () => void;
	isHighlighted?: boolean;
}

function Square({ value, onClick, isHighlighted }: SquareProps) {
	return (
		<button className={`square${isHighlighted ? ' win' : ''}`} onClick={onClick}>
			{value}
		</button>
	);
}

function Board() {
	const [squares, setSquares] = useState<SquareValue[]>(Array(9).fill(null));
	const [xIsNext, setXIsNext] = useState(true);

	const hasCelebratedRef = useRef(false);

	const calculateWinner = (
		s: SquareValue[],
	): { winner: SquareValue; line: number[] | null } => {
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

		for (let i = 0; i < lines.length; i++) {
			const [a, b, c] = lines[i];
			if (s[a] && s[a] === s[b] && s[a] === s[c]) {
				return { winner: s[a], line: [a, b, c] };
			}
		}
		return { winner: null, line: null };
	};

	const handleClick = (i: number) => {
		if (squares[i] || calculateWinner(squares).winner) {
			return;
		}

		const newSquares = squares.slice();
		newSquares[i] = xIsNext ? 'X' : 'O';
		setSquares(newSquares);
		setXIsNext(!xIsNext);
	};

	const { winner, line } = calculateWinner(squares);
	const isDraw = squares.every(square => square !== null);

	useEffect(() => {
		if (winner && !hasCelebratedRef.current) {
			hasCelebratedRef.current = true;
			confetti({
				particleCount: 120,
				spread: 70,
				origin: { y: 0.3 },
				scalar: 1.1,
			});
		}
	}, [winner]);
	
	let status;
	if (winner) {
		status = `Winner: ${winner}`;
	} else if (isDraw) {
		status = 'Draw!';
	} else {
		status = `Next player: ${xIsNext ? 'X' : 'O'}`;
	}

	const resetGame = () => {
		setSquares(Array(9).fill(null));
		setXIsNext(true);
		hasCelebratedRef.current = false;
	};

	return (
		<div className="game">
			<div className="game-info">
				<div className="status">{status}</div>
				<button className="reset-button" onClick={resetGame}>
					New Game
				</button>
			</div>
			<div className="board">
				{squares.map((square, i) => (
					<Square
						key={i}
						value={square}
						isHighlighted={Boolean(line && line.includes(i))}
						onClick={() => handleClick(i)}
					/>
				))}
			</div>
		</div>
	);
}

function App() {
	return (
		<div className="app">
			<h1>Tic Tac Toe</h1>
			<Board />
		</div>
	);
}

export default App;

