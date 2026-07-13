import { useState, React } from "react";
import "./play.css";
export function Play() {
	const [myNumber, setMyNumber] = useState(
		parseInt(localStorage.getItem("playNumber") || 0),
	);
	function increment() {
		const newNumber = myNumber + 1;
		setMyNumber(newNumber);
		localStorage.setItem("playNumber", newNumber);
	}
	return (
		<>
			<h1 className="test">Play</h1>
			<span>{myNumber}</span>
			<button onClick={increment}>Play</button>
		</>
	);
}
