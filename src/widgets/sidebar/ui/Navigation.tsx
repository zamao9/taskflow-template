import { NavLink } from 'react-router';
import { navigationGroups } from '../model/navigation';
import useMediaQuery from '@/shared/lib/hooks/use-media-query';
import './navigation.sass';

const Navigation = () => {
	const mainGroup = navigationGroups.main;
	const bottomGroup = navigationGroups.bottom;
	const isDesktop = useMediaQuery('(min-width: 992px)');

	return (
		<nav className='navigation' aria-label='Основная навигация'>
			<ul className='navigation__list'>
				{mainGroup.items.map((item) => {
					const Icon = item.icon;

					return (
						<li className='navigation__item' key={item.id}>
							<NavLink
								to={item.path}
								className={({ isActive }) =>
									isActive ? 'navigation__link is-active' : 'navigation__link'
								}
							>
								<Icon width={20} height={20} />
								{isDesktop && <span className='navigation__text'>{item.label}</span>}
							</NavLink>
						</li>
					);
				})}
			</ul>

			<div className='dividing-line' aria-hidden='true' />

			<ul className='navigation__list'>
				{bottomGroup.items.map((item) => {
					const Icon = item.icon;

					return (
						<li className='navigation__item' key={item.id}>
							<NavLink
								to={item.path}
								className={({ isActive }) =>
									isActive ? 'navigation__link is-active' : 'navigation__link'
								}
							>
								<Icon width={20} height={20} />
								{isDesktop && <span className='navigation__text'>{item.label}</span>}
							</NavLink>
						</li>
					);
				})}
			</ul>
		</nav>
	);
};

export default Navigation;
