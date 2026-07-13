import React from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";

export function Login({ setUser }) {
	const [userName, setUserName] = React.useState("");
	const navigate = useNavigate();

	function userNameChange(event) {
		setUserName(event.target.value);
	}

	function loginUser() {
		if (userName) {
			alert("Login successful!");
			localStorage.setItem("user", userName);
			setUser(userName);
			navigate("/play");
		} else {
			alert("Invalid username");
		}
	}

	return (
		<main className="login-page container-fluid bg-secondary text-center">
			<h1>Login</h1>
			<input type="text" placeholder="Username" onChange={userNameChange} />
			<button onClick={loginUser}>Login</button>
		</main>
	);
}
