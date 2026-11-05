import { PromoBanner } from '@/shared/ui/promo-banner';
import Navigation from '@/widgets/sidebar/ui/Navigation';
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

			{/* Баннер подписки Pro */}
			<PromoBanner />
		</aside>
	);
};

export default Sidebar;
