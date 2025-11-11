import { useSelector } from "react-redux";
import { MovieItem } from "../../components/MovieItem/MovieItem";
import styles from "./Favorites.module.css";

export function Favorites() {
	const movies = useSelector((state) => state.favorito.movies);
	console.log(movies);
	return (
		<section>
			<h1>Meus filmes favoritos</h1>
			<div className={styles.moviesList}>
				{movies.map((movie) => (
					<MovieItem key={movie.id} movie={movie} />
				))}
			</div>
		</section>
	);
}
