import { DashboardPage } from '@/pages/dashboard';
import { AppLayout } from '@/widgets/app-layout';
import { Routes, Route } from 'react-router';

const AppRouter = () => {
	return (
		<Routes>
			<Route path='/' element={<AppLayout />}>
				<Route index element={<DashboardPage />} />
				<Route path='tasks' element={<div>Мои задачи</div>} />
				<Route path='projects' element={<div>Проекты</div>} />
				<Route path='team' element={<div>Команда</div>} />
				<Route path='calendar' element={<div>Календарь</div>} />
				<Route path='notifications' element={<div>Уведомления</div>} />
				<Route path='settings' element={<div>Настройки</div>} />
			</Route>
		</Routes>
	);
};

export default AppRouter;
