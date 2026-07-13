import { useEffect, useState, React } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./app.css";

import {
	BrowserRouter,
	NavLink,
	Route,
	Routes,
	useNavigate,
} from "react-router-dom";
import { Login } from "./login/login";
import { Play } from "./play/play";
import { Scores } from "./scores/scores";
import { About } from "./about/about";

export default function App() {
	const [user, setUser] = useState(localStorage.getItem("user") || "");

	const navigate = useNavigate();

	useEffect(() => {
		console.log("Logged in user", user);
		if (!user) {
			navigate("/login");
		}
	}, [user, navigate]);

	function logoutClick() {
		localStorage.removeItem("user");
		setUser(null);
		navigate("/login");
	}
	return (
		<div className="body bg-dark text-light">
			{user && (
				<header className="myHeader container-fluid">
					<nav className="navbar fixed-top navbar-dark">
						<div className="navbar-brand">
							Welcome<sup>&reg;</sup> {user}
						</div>

						<menu className="navbar-nav">
							<li className="nav-item">
								<NavLink className="nav-link" onClick={logoutClick}>
									Logout
								</NavLink>
							</li>

							<li className="nav-item">
								<NavLink className="nav-link" to="play">
									Play
								</NavLink>
							</li>
							<li className="nav-item">
								<NavLink className="nav-link" to="scores">
									Scores
								</NavLink>
							</li>
							<li className="nav-item">
								<NavLink className="nav-link" to="about">
									About
								</NavLink>
							</li>
						</menu>
					</nav>
				</header>
			)}

			<Routes>
				<Route path="/" element={<Login setUser={setUser} />} exact />
				<Route path="/play" element={<Play />} />
				<Route path="/scores" element={<Scores />} />
				<Route path="/about" element={<About />} />
				<Route path="*" element={<Login setUser={setUser} />} />
			</Routes>

			<footer className="bg-dark text-white-50">
				<div className="container-fluid">
					<span className="text-reset">Author Name(s)</span>
					<a
						className="text-reset"
						href="https://github.com/webprogramming260/simon-react"
					>
						Source
					</a>
				</div>
			</footer>
		</div>
	);
}

function NotFound() {
	return (
		<main className="container-fluid bg-secondary text-center">
			404: Return to sender. Address unknown.
		</main>
	);
}
