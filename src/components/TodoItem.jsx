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
	const numId = Number(id);

	const todo = todos.find((item) => item.id === numId);

	if (!todo) {
		return <div> Loading error</div>;
	}
	const { completed, title } = todo;

	return (
		<>
			<button className={styles.btn} onClick={() => navigate(-1)}>
				Go back
			</button>
			<div className="card">
				<div className="cardContent">
					<input
						type="checkbox"
						checked={completed}
						onChange={() => toggleCompleted(numId, completed)}
					/>
					{editingId === numId ? (
						<input
							type="text"
							value={editingTitle ?? ''}
							onChange={({ target }) => setEditingTitle(target.value)}
							onBlur={() => updateTodoHandler(numId)}
							onKeyDown={(e) => {
								if (e.key === 'Enter') {
									updateTodoHandler(numId);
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
							setEditingId(numId);
							setEditingTitle(title);
						}}
					>
						<FiEdit />
					</button>
					<button onClick={() => deleteTodoHandler(numId)} className={styles.btn}>
						Удалить
					</button>
				</div>
			</div>
		</>
	);
};
