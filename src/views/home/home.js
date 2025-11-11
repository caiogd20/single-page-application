import styles from "./home.module.css";
export function Home() {
	return (
		<section className={styles.home}>
			<h1>Home page</h1>
			<div>
				<p>
					Welcome to the Movie App! Explore popular movies, view
					details, and manage your favorites all in one place.
				</p>
			</div>
		</section>
	);
}
