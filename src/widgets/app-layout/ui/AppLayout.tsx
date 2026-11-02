import { Sidebar } from '../../sidebar';
import { Outlet } from 'react-router';
import './app-layout.sass';
import { Header } from '../../header';

const AppLayout = () => {
	return (
		<div className='app-layout'>
			<Sidebar />
			<div className='main-content'>
				<Header />
				<Outlet />
			</div>
		</div>
	);
};

export default AppLayout;
