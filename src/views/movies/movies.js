import { Link } from "react-router-dom";
import { MovieItem } from "../../components/MovieItem/MovieItem";
import { useMovies } from "../../hooks/useMovies";
import styles from "./Movies.module.css";
import { useSelector } from "react-redux";
import { queryClient } from "../../App";
import { getMovie } from "../../services/movies.service";

export function Movies() {
	const { data: movies, isLoading } = useMovies();
	const totalMovies = useSelector((state) => state.favorito.movies.length);
	async function PrefetchMovie(movieId) {
		await queryClient.prefetchQuery({
			queryKey: ["movies", parseInt(movieId)],
			queryFn: async () => {
				const { data } = await getMovie(movieId);
				return data;
			},
			enabled: !!movieId,
		});
	}
	if (isLoading) {
		return <p>Carregando filmes...</p>;
	}
	return (
		<section className={styles.movies}>
			<h1>Filmes popuares</h1>
			<div>
				<Link className={styles.favoritesBtn} to={"/movies/favorites"}>
					Meus favoritos({totalMovies})
				</Link>
			</div>
			<div className={styles.moviesList}>
				{movies.map((movie) => (
					<div
						key={movie.id}
						onMouseEnter={() => PrefetchMovie(movie.id)}
					>
						<MovieItem movie={movie} />
					</div>
				))}
			</div>
		</section>
	);
}
