import { Link } from "react-router-dom"
import styles from "./MovieItem.module.css"
import { addMovie, removeMovie } from "../../store/reducers/favorito"
import { useDispatch, useSelector } from "react-redux"
export function MovieItem({ movie }) {
	const release_date= new Date(movie.release_date)
	const year = release_date.getFullYear()
	const dispatch = useDispatch();
	const movies = useSelector((state) => state.favorito.movies);
	function renderBtn() {
		if (movies.find((m) => m.id === movie.id)) {
			return <button onClick={() => dispatch(removeMovie(movie))}>Remover dos favoritos</button>;
		}
		return <button onClick={() => dispatch(addMovie(movie))}>Adicionar aos favoritos</button>;
	}
	return (
		<div className={styles.movie}>
			{movie.poster_path && (
				<img
					src={`https://image.tmdb.org/t/p/w200/${movie.poster_path}`}
					alt=""
				/>
			)}
			<h3>{`${movie.title},${year}`}</h3>
			<p>
				<Link className={styles.detailsBtm} to={`/movies/${movie.id}`}>Ver detales</Link>
				<p>{renderBtn()}</p>
			</p>
		</div>
	)
}

