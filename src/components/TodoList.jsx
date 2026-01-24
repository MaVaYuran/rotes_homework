import { Link } from 'react-router-dom';
import styles from './TodoList.module.css';

export const TodoList = ({ todos, fTodos, searchValue }) => {
	return (
		<>
			<ol>
				{(searchValue ? fTodos : todos).map(({ id, title }) => (
					<li key={id} className={`${styles.cardList} card`}>
						<Link to={`/todos/${id}`} className={styles.cardTitle}>
							{title}
						</Link>
					</li>
				))}
			</ol>
		</>
	);
};
