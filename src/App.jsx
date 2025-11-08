import { MainPage } from './components/MainPage';
import { Link, Routes, Route, Navigate } from 'react-router-dom';
import { TodoItem } from './components/TodoItem';
import { NotFound } from './components/NotFound';
import { useRequestGetTodos } from './hooks';
import { TODO_URL } from './constants';
import styles from './App.module.css';

export const App = () => {
	const { todos, setTodos, isLoading, error } = useRequestGetTodos(TODO_URL);
	return (
		<div className={styles.app}>
			<Routes>
				<Route
					path="/"
					element={
						<MainPage
							todos={todos}
							isLoading={isLoading}
							error={error}
							setTodos={setTodos}
						/>
					}
				></Route>
				<Route path="task/:id" element={<TodoItem todos={todos} setTodos={setTodos} />} />
				<Route path="/404" element={<NotFound />} />
				<Route path="*" element={<Navigate to={'/404'} />} />
			</Routes>
		</div>
	);
};
