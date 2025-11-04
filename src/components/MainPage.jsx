import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useCreateTodo, useSortTodos, useFilteredTodos, useDebounce } from '../hooks';
import { CreateForm } from './CreateForm';
import { TodoList } from './TodoList';
import { ToggleTheme } from './ToggleTheme';
import styles from './MainPage.module.css';
import { TODO_URL } from '../constants';

export const MainPage = ({ todos, error, isLoading, setTodos }) => {
	const [isDarkMode, setIsDarkMode] = useState(false);
	const [searchQuery, setSearchQuery] = useState('');

	// const { todos, error, isLoading, setTodos } = useRequestGetTodos(TODO_URL);
	const { title, setTitle, createTodoHandler } = useCreateTodo(TODO_URL, setTodos);

	const { sortTodos } = useSortTodos(todos, setTodos);
	const debouncedQuery = useDebounce(searchQuery, 300);
	const { filteredTodos } = useFilteredTodos(todos, debouncedQuery);

	return (
		<div className={`${styles.main} ${isDarkMode ? styles.dark : ''}`}>
			<NavLink to="/" style={{ textDecoration: 'none' }}>
				Главная
			</NavLink>

			<ToggleTheme isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
			<CreateForm
				title={title}
				setTitle={setTitle}
				createTodoHandler={createTodoHandler}
			/>
			<button className={styles.btn} onClick={sortTodos} type="button">
				Сортировать задачи
			</button>
			<input
				className={styles.input}
				type="text"
				value={searchQuery}
				onChange={({ target }) => setSearchQuery(target.value)}
				placeholder="Найти задачу"
			/>
			<h3 className={styles.title}>Список дел {isLoading && 'загружается'}:</h3>
			{error && <div className={styles.error}>{error}</div>}

			<TodoList
				searchQuery={searchQuery}
				filteredTodos={filteredTodos}
				todos={todos}
				setTodos={setTodos}
				isLoading={isLoading}
			/>
		</div>
	);
};
