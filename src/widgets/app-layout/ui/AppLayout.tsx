import { Outlet } from 'react-router';
import { Header } from '@/widgets/header';
import { Sidebar } from '@/widgets/sidebar';
import './app-layout.sass';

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
