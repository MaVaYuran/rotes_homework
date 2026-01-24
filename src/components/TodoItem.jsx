import { useParams, useNavigate } from 'react-router-dom';
import { FiEdit } from 'react-icons/fi';
import { RESPONCE_ERROR, TODO_URL } from '../constants.js';
import styles from './TodoItem.module.css';
import { useEffect, useState } from 'react';

export const TodoItem = () => {
	const navigate = useNavigate();
	const { id } = useParams();
	const [todo, setTodo] = useState(null);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		fetch(`${TODO_URL}/${id}`)
			.then((resp) => {
				if (!resp.ok) throw RESPONCE_ERROR;
				return resp.json();
			})
			.then((data) => setTodo(data))
			.catch((error) => {
				console.log(error);
			})
			.finally(() => setIsLoading(false));
	}, [id]);

	const deleteTodo = async () => {
		try {
			const resp = await fetch(`${TODO_URL}/${id}`, { method: 'DELETE' });
			if (!resp.ok) throw RESPONCE_ERROR;
			navigate('/todos');
		} catch (error) {
			console.log(error);
		}
	};

	const handleEdit = () => {
		navigate(`/todos/${id}/edit`);
	};

	const toggleCompleted = () => {
		setTodo({ ...todo, completed: !todo.completed });
	};

	if (isLoading) return <h2>Loading...</h2>;

	return (
		<div className={styles.cardContainer}>
			<button className={styles.btn} onClick={() => navigate('/todos')}>
				Go back
			</button>
			<br />
			<br />
			<div className={`${styles.cardContent} card `}>
				<div className={styles.row}>
					<input type="checkbox" checked={todo.completed} onChange={toggleCompleted} />

					<p className={`${styles.cardTitle} ${todo.completed ? styles.disabled : ''}`}>
						{todo.title}
					</p>
				</div>
				<div>
					<button className={styles.updateBtn} onClick={handleEdit}>
						<FiEdit />
					</button>
					<button onClick={deleteTodo} className={styles.btn}>
						Удалить
					</button>
				</div>
			</div>
		</div>
	);
};
