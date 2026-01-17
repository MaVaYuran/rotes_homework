import { Link, Outlet } from 'react-router-dom';
import styles from './TodoList.module.css';

export const TodoList = ({ searchQuery, filteredTodos, todos, isLoading }) => {
	return (
		<>
			{isLoading ? (
				<div className={styles.loader}></div>
			) : (
				<ol>
					{(searchQuery.trim ? filteredTodos : todos).map(({ id, title }) => (
						<li key={id} className={`${styles.cardList} card`}>
							<Link to={`task/${id}`} className={styles.cardTitle}>
								{title}
							</Link>
						</li>
					))}
				</ol>
			)}
		</>
	);
};
