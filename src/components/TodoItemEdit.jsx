import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { RESPONCE_ERROR, TODO_URL } from '../constants';

export const TodoItemEdit = () => {
	const { id } = useParams();
	const navigate = useNavigate();
	const [todo, setTodo] = useState(null);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		fetch(`${TODO_URL}/${id}`)
			.then((resp) => {
				if (!resp.ok) throw RESPONCE_ERROR;
				return resp.json();
			})
			.then((data) => setTodo(data))
			.then((error) => console.error(error))
			.finally(() => setIsLoading(false));
	}, [id]);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setTodo({ ...todo, [name]: value });
	};

	const updateTodo = async (id, payload) => {
		try {
			const resp = await fetch(`${TODO_URL}/${id}`, {
				method: 'PATCH',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(payload),
			});
			if (!resp.ok) throw RESPONCE_ERROR;
		} catch (error) {
			console.log(error.message);
		}
	};

	const onSubmit = async (e) => {
		e.preventDefault();
		await updateTodo(id, todo);
		navigate('/todos/' + id);
	};

	if (isLoading) return <h2>Loading...</h2>;
	return (
		<form
			onSubmit={onSubmit}
			style={{
				height: '100vh',
				display: 'flex',
				justifyContent: 'center',
				alignItems: 'center',
			}}
		>
			<input value={todo.title} onChange={handleChange} name="title" />
			<button>Edit</button>
		</form>
	);
};
