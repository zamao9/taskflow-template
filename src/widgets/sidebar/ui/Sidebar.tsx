import Navigation from './Navigation';
import './sidebar.sass';

const Sidebar = () => {
	return (
		<aside className='sidebar'>
			{/* Основное сайдбара */}
			<div className='sidebar__main'>
				{/* Шапка с иконкой и названием */}
				<div className='sidebar__header'>
					{/* Иконка логотип */}
					<div className='sidebar__icon-logo' aria-hidden='true'></div>
					{/* Название */}
					<span className='title'>TaskFlow</span>
				</div>

				{/* Разделительная линия */}
				<div className='dividing-line' aria-hidden='true'></div>

				{/* Навигация */}
				<Navigation />
			</div>
		</aside>
	);
};

export default Sidebar;
