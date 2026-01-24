import { createBrowserRouter } from 'react-router-dom';
import { TodoLayout } from '../layout/TodoLayout';
import { NotFound } from '../components/NotFound';
import { Navigate } from 'react-router-dom';

export const router = createBrowserRouter([
	{
		path: '/todos/:id?/:edit?',
		element: <TodoLayout />,
	},
	{ path: '/404', element: <NotFound /> },
	{ path: '*', element: <Navigate to={'/404'} /> },
]);
