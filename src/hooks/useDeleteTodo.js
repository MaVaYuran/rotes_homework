export const useDeleteTodo = (TODO_URL, setTodos, navigate) => {
	const deleteTodoHandler = (id) => {
		fetch(`${TODO_URL}/${id}`, { method: 'DELETE' })
			.then((rowData) => rowData.json())
			.then(() => {
				setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
				navigate('/');
			})
			.catch((error) => console.error('Deleting todo error', error));
	};
	return { deleteTodoHandler };
};
