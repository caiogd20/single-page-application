import { getMovie, getPopularMovies } from "../services/movies.service";
import { useQuery } from "@tanstack/react-query";

export function useMovies(){
	return useQuery({
		queryKey: ["movies"],
		queryFn: async () => {
			const {data} = await getPopularMovies()
			return data.results;
		}
	})
};
export function useMovie(movieId){
	return useQuery({
		queryKey: ["movies", parseInt(movieId)],
		queryFn: async () => {
			const { data } = await getMovie(movieId);
			return data;
		},
		enabled: !!movieId,
	})
}


