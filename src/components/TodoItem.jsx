import { useParams, useNavigate } from 'react-router-dom';
import { FiEdit } from 'react-icons/fi';
import { useDeleteTodo, useUpdateTodo, useToggleCompleted } from '../hooks';
import { TODO_URL } from '../constants.js';
import styles from './TodoItem.module.css';

export const TodoItem = ({ todos, setTodos }) => {
	const navigate = useNavigate();

	const { editingId, setEditingId, editingTitle, setEditingTitle, updateTodoHandler } =
		useUpdateTodo(TODO_URL, setTodos);
	const { deleteTodoHandler } = useDeleteTodo(TODO_URL, setTodos, navigate);
	const { toggleCompleted } = useToggleCompleted(TODO_URL, setTodos);

	const { id } = useParams();

	const todo = todos.find((item) => item.id === id);

	if (!todo) {
		return <div> Loading error</div>;
	}
	const { completed, title } = todo;

	return (
		<div className={styles.cardContainer}>
			<button className={styles.btn} onClick={() => navigate(-1)}>
				Go back
			</button>
			<br />
			<br />
			<div className={`${styles.cardContent} card `}>
				<div className={styles.row}>
					<input
						type="checkbox"
						checked={completed}
						onChange={() => toggleCompleted(id, completed)}
					/>
					{editingId === id ? (
						<input
							type="text"
							value={editingTitle ?? ''}
							onChange={({ target }) => setEditingTitle(target.value)}
							onBlur={() => updateTodoHandler(id)}
							onKeyDown={(e) => {
								if (e.key === 'Enter') {
									updateTodoHandler(id);
								}
							}}
						/>
					) : (
						<p className={`${styles.cardTitle} ${completed ? styles.disabled : ''}`}>
							{title}
						</p>
					)}
				</div>
				<div>
					<button
						className={styles.updateBtn}
						onClick={() => {
							setEditingId(id);
							setEditingTitle(title);
						}}
					>
						<FiEdit />
					</button>
					<button onClick={() => deleteTodoHandler(id)} className={styles.btn}>
						Удалить
					</button>
				</div>
			</div>
		</div>
	);
};
