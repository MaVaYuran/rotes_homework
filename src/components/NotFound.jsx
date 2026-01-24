import { Link } from 'react-router-dom';

const NotFound = () => {
	return (
		<div>
			<h3> Error 404. This page not exists</h3>
			<Link to="/todos">Go back</Link>
		</div>
	);
};

export { NotFound };
