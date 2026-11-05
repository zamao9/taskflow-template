import TasksProgress from './tasks-progress/TasksProgress';
import './dashboard-page.sass';

const DashboardPage = () => {
	return (
		<div className='dashboard-page'>
			{/* Главное описание страницы */}
			<div className='dashboard-page__offer'>
				<h1 className='title'>Привет, Алексей</h1>
				<p>Сегодня отличный день, чтобы сделать что-то крутое!</p>
			</div>

			{/* Левая часть главной */}
			<div className='dashboard-page__primary'>
				{/* Прогресс задач */}
				<TasksProgress />
			</div>

			{/* Правая часть главной */}
			<div className='dashboard-page__secondary'></div>
		</div>
	);
};

export default DashboardPage;
