import { Link } from "react-router-dom";
import styles from "./Header.module.css"


export function Header(){
	return(
		<section className={styles.header}>
		<h1>apricação de filmes</h1>
		<ul>
		<li><Link className={styles.menuBtn} to={"/"}>Home</Link></li>
		<li><Link className={styles.menuBtn}  to={"/movies"}>Movies</Link></li>
		</ul>
		</section>
	)
}
