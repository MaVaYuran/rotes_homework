import React from 'react';
import { useParams } from 'react-router-dom';
import { TodoItem } from '../components/TodoItem';
import { TodoItemEdit } from '../components/TodoItemEdit';
import { MainPage } from '../components/MainPage';

export const TodoLayout = () => {
	const { id, edit } = useParams();
	return (
		<div>
			{id ? (
				edit ? (
					<div>
						<TodoItemEdit />
					</div>
				) : (
					<TodoItem />
				)
			) : (
				<MainPage />
			)}
		</div>
	);
};
