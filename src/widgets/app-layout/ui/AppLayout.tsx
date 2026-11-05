import { Outlet } from 'react-router';
import './app-layout.sass';
import { Header } from '@/widgets/header';
import { Sidebar } from '@/widgets/sidebar';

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
