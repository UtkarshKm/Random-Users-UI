import { useEffect, useState } from "react";
import "./RandomUser.css";

function RandomUser() {
	const [user, setUser] = useState(null);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState("");

	useEffect(() => {
		async function GetRandomUser() {
			setIsLoading(true);
			setError("");
			const url =
				"https://api.freeapi.app/api/v1/public/randomusers/user/random";
			const options = {
				method: "GET",
				headers: { accept: "application/json" },
			};

			try {
				const response = await fetch(url, options);
				const data = await response.json();

				if (!response.ok || !data?.data) {
					throw new Error("Unable to fetch user details right now.");
				}

				setUser(data.data);
			} catch (error) {
				setError(error.message || "Something went wrong.");
			} finally {
				setIsLoading(false);
			}
		}

		GetRandomUser();
	}, []);

	return (
		<main className="page">
			<h1 className="title">Random User</h1>
			<p className="subtitle">Fetched automatically on component mount</p>
			<section className="user-card">
				{isLoading && <h3 className="state-text">Loading user...</h3>}
				{!isLoading && error && <h3 className="error-text">{error}</h3>}
				{!isLoading && !error && user && (
					<>
						<img
							className="avatar"
							src={user.picture.large}
							alt={`${user.name.first} ${user.name.last}`}
						/>
						<h2 className="name">{`${user.name.title} ${user.name.first} ${user.name.last}`}</h2>
						<p className="meta">@{user.login.username}</p>
						<div className="info-list">
							<p>
								<span>Email:</span> {user.email}
							</p>
							<p>
								<span>Phone:</span> {user.phone}
							</p>
							<p>
								<span>Age:</span> {user.dob.age}
							</p>
							<p>
								<span>Country:</span> {user.location.country}
							</p>
						</div>
					</>
				)}
			</section>
		</main>
	);
}

export default RandomUser;
