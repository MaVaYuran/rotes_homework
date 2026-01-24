import { useState } from 'react';
import { RESPONCE_ERROR, TODO_URL } from '../constants';
import styles from './CreateForm.module.css';

export const CreateForm = ({ todos, setTodos }) => {
	const [error, setError] = useState(null);
	const [title, setTitle] = useState('');

	const createTodo = async () => {
		try {
			const resp = await fetch(TODO_URL, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ title, completed: false }),
			});
			if (!resp.ok) throw RESPONCE_ERROR;
			const newTodo = await resp.json();
			setTodos([...todos, newTodo]);
		} catch (error) {
			setError(error.message);
		}
	};

	return (
		<form className={styles.createForm} onSubmit={createTodo}>
			<input
				className={styles.input}
				type="text"
				placeholder="Введите задачу"
				value={title}
				onChange={({ target }) => setTitle(target.value)}
			/>

			<button type="submit" className={styles.btn}>
				Cоздать
			</button>
		</form>
	);
};
