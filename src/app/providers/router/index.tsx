import { Routes, Route } from 'react-router';
import AppLayout from '../../../widgets/app-layout/ui/AppLayout';

const AppRouter = () => {
	return (
		<Routes>
			<Route path='/' element={<AppLayout />}>
				<Route index element={<div>Главная</div>} />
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
