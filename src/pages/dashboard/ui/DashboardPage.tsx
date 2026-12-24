import MyTasksProgress from '@/pages/dashboard/ui/my-tasks-progress/MyTasksProgress';
import { MyTasks } from '@/pages/dashboard/ui/my-tasks';
import { TeamActivity } from '@/pages/dashboard/ui/team-activity';
import { UpcomingTasks } from '@/pages/dashboard/ui/upcoming-tasks';
import { DeadlineCalendar } from '@/widgets/deadline-calendar';
import './dashboard-page.sass';

const DashboardPage = () => {
	return (
		<div className='dashboard-page'>
			{/* Главное описание страницы */}
			<div className='dashboard-page__offer'>
				<h1 className='title dashboard-page__title'>Привет, пользователь</h1>
				<p>Сегодня отличный день, чтобы сделать что-то крутое!</p>
			</div>

			{/* Левая часть главной */}
			<div className='dashboard-page__primary'>
				{/* Прогресс задач */}
				<MyTasksProgress />

				{/* Мои задачи */}
				<MyTasks />

				{/* Актовность команды */}
				<TeamActivity />
			</div>

			{/* Правая часть главной */}
			<div className='dashboard-page__secondary'>
				{/* Календарь активности */}
				<DeadlineCalendar />

				{/* Ближайшие задачи */}
				<UpcomingTasks />
			</div>
		</div>
	);
};

export default DashboardPage;
