import { useParams } from "react-router-dom"
import { useMovie } from "../../hooks/useMovies"
import styles from "./MovieDetail.module.css"

export function MovieDetail(){
	const {id} = useParams()
	const {data:movie,isLoading} = useMovie(id)
	if(isLoading){
		return <p>Carregando detalhes do filme...</p>
	}
	return(
		<section className={styles.movie}>
			{movie.poster_path && (
				<img
					src={`https://image.tmdb.org/t/p/w300/${movie.poster_path}`}
					alt=""
				/>
			)}
			<h1>{movie.title}</h1>
			<p>{movie.overview}</p>
		</section>
		
	)
}
