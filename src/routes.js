import { createBrowserRouter } from "react-router-dom";
import { RootLayaout } from "./views/RootLayaout";
import { Favorites } from "./views/favorites/Favorites";



export const routes = createBrowserRouter([
	{
		path: "/",
		element: <RootLayaout />,
		children: [
			{
				path: "/",
				lazy:async() =>{
					const { Home } = await import("./views/home/home");
					return { Component: Home}
				}
			},
			{
				path: "/movies",
				lazy: async() =>{
					const { Movies } = await import("./views/movies/movies");
					return { Component: Movies}
				}
			},
			{
				path: "/movies/:id",
				lazy: async() =>{
					const { MovieDetail } = await import("./views/movieDetail/MovieDetail");
					return { Component: MovieDetail}
				}
			},
			{
				path: "/movies/favorites",
				element: <Favorites />,
			},
		],
	},
]);
