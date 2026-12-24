import { PromoBanner } from '@/shared/ui/promo-banner';
import Navigation from '@/widgets/sidebar/ui/Navigation';
import useMediaQuery from '@/shared/lib/hooks/use-media-query';
import './sidebar.sass';
import { MenuIcon } from '@/shared/ui/icons';
import { useEffect, useRef, useState } from 'react';

const Sidebar = () => {
	const isDesktop = useMediaQuery('(min-width: 992px)');
	const isMobile = useMediaQuery('(max-width: 576px)');

	const [isOpened, setIsOpened] = useState(false);
	const sidebarRef = useRef<HTMLElement>(null);

	useEffect(() => {
		if (!isOpened) return;

		document.body.style.overflow = 'hidden';

		const handleClickOutside = (event: PointerEvent) => {
			if (event.target instanceof Node && !sidebarRef.current?.contains(event.target)) {
				setIsOpened(false);
			}
		};

		const handlePageScroll = (event: Event) => {
			if (event.target instanceof Node && !sidebarRef.current?.contains(event.target)) {
				setIsOpened(false);
			}
		};

		document.addEventListener('pointerdown', handleClickOutside);
		document.addEventListener('wheel', handlePageScroll, { passive: true });
		document.addEventListener('touchmove', handlePageScroll, { passive: true });

		return () => {
			document.body.style.overflow = '';

			document.removeEventListener('pointerdown', handleClickOutside);
			document.removeEventListener('wheel', handlePageScroll);
			document.removeEventListener('touchmove', handlePageScroll);
		};
	}, [isOpened]);

	return (
		<aside ref={sidebarRef} className={`sidebar${isOpened && isMobile ? ' is-opened' : ''}`}>
			{/* Кнопка меню */}
			{isMobile && (
				<button
					type='button'
					className='sidebar__menu-button'
					aria-label='Меню'
					aria-expanded={isOpened}
					onClick={() => setIsOpened((prev) => !prev)}
				>
					<MenuIcon width={40} height={40} />
				</button>
			)}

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
