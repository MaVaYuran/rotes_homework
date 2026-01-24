import { useEffect } from 'react';
import { NotFound } from './components/NotFound';
import styles from './App.module.css';
import { TodoList } from './components/TodoList';
import { RESPONCE_ERROR, TODO_URL } from './constants';

export const App = () => {
	return (
		<div className={styles.app}>
			<TodoList />
		</div>
	);
};
