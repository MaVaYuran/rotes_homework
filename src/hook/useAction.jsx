import { RESPONCE_ERROR, TODO_URL } from '../constants';
import { useState, useEffect } from 'react';

export const useAction = (order, searchValue) => {
	const [todos, setTodos] = useState([]);
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState(null);

	const fetchTodos = async () => {
		try {
			setIsLoading(true);
			const responce = await fetch(
				`${TODO_URL}?_sort=title&_order=${order}&q=${searchValue}`,
			);
			if (!responce.ok) throw RESPONCE_ERROR;
			const loadedTodos = await responce.json();
			setTodos(loadedTodos);
			setIsLoading(false);
		} catch (error) {
			setError(error.message);
			setIsLoading(false);
		}
	};

	useEffect(() => {
		fetchTodos();
	}, [order, searchValue]);

	return { todos, isLoading, error };
};
