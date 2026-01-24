import { useState } from 'react';
import { CreateForm } from './CreateForm';
import { TodoList } from './TodoList';
import { ToggleTheme } from './ToggleTheme';
import styles from './MainPage.module.css';
import { useAction } from '../hook/useAction';
import { HiArrowDown, HiArrowUp } from 'react-icons/hi';

export const MainPage = () => {
	const [isDarkMode, setIsDarkMode] = useState(false);
	const [searchValue, setSearchValue] = useState('');
	const [order, setOrder] = useState('asc');
	const [fTodos, setFTodos] = useState([]);

	const { todos, isLoading, error } = useAction(order, searchValue);

	const handleOrder = () => {
		setOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
	};

	const handleSearch = (e) => {
		e.preventDefault();
		setFTodos(
			todos.filter((todo) =>
				todo.title.toLowerCase().includes(searchValue.toLowerCase()),
			),
		);
	};

	if (isLoading) return <h2>Loading...</h2>;
	if (error) return <h2>{}error</h2>;

	return (
		<div className={`${styles.main} ${isDarkMode ? styles.dark : ''}`}>
			<ToggleTheme isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
			<CreateForm />
			<div
				style={{
					display: 'flex',
					justifyContent: 'center',
					alignItems: 'center',
					gap: '6px',
				}}
			>
				<button className={styles.btn} onClick={handleOrder}>
					Сортировать задачи
				</button>
				{order === 'desc' ? (
					<HiArrowDown style={{ fontSize: '1.2rem' }} />
				) : (
					<HiArrowUp style={{ fontSize: '1.2rem' }} />
				)}
			</div>
			<form onSubmit={handleSearch}>
				<input
					className={styles.input}
					type="text"
					value={searchValue}
					onChange={({ target }) => setSearchValue(target.value)}
				/>
				<button className={styles.btn}>Найти задачу</button>
			</form>
			<h3 className={styles.title}>Список дел:</h3>

			<TodoList todos={todos} fTodos={fTodos} searchValue={searchValue} />
		</div>
	);
};
