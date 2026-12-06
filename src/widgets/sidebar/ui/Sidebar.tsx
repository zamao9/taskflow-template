import { PromoBanner } from '@/shared/ui/promo-banner';
import Navigation from '@/widgets/sidebar/ui/Navigation';
import useMediaQuery from '@/shared/lib/hooks/use-media-query';
import './sidebar.sass';

const Sidebar = () => {
	const isDesktop = useMediaQuery('(min-width: 992px)');

	return (
		<aside className='sidebar'>
			{/* Основное сайдбара */}
			<div className='sidebar__main'>
				{/* Шапка с иконкой и названием */}
				<div className='sidebar__header'>
					{/* Иконка логотип */}
					<div className='sidebar__icon-logo' aria-hidden='true'></div>
					{/* Название */}
					{isDesktop && <span className='title'>TaskFlow</span>}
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
