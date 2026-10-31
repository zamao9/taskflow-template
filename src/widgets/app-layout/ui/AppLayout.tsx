import { Sidebar } from '../../sidebar';
import { Outlet } from 'react-router';
import './appLayout.sass';

const AppLayout = () => {
	return (
		<div className='app-layout'>
			<Sidebar />
			<div className='main-content'>
				<Outlet />
			</div>
		</div>
	);
};

export default AppLayout;
