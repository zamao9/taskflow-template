import CalendarIcon from '../../../shared/ui/icons/CalendarIcon';
import FolderIcon from '../../../shared/ui/icons/FolderIcon';
import HomeIcon from '../../../shared/ui/icons/HomeIcon';
import NotificationIcon from '../../../shared/ui/icons/NotificationIcon';
import SettingsIcon from '../../../shared/ui/icons/SettingsIcon';
import TasksIcon from '../../../shared/ui/icons/TasksIcon';
import TeamIcon from '../../../shared/ui/icons/TeamIcon';
import type { NavigationGroup } from './types';

export const navigationGroups: [NavigationGroup, NavigationGroup] = [
	{
		id: 'main',
		items: [
			{
				id: 'home',
				label: 'Главная',
				path: '/',
				icon: HomeIcon,
			},
			{
				id: 'tasks',
				label: 'Мои задачи',
				path: '/tasks',
				icon: TasksIcon,
			},
			{
				id: 'projects',
				label: 'Проекты',
				path: '/projects',
				icon: FolderIcon,
			},
			{
				id: 'team',
				label: 'Команда',
				path: '/team',
				icon: TeamIcon,
			},
			{
				id: 'calendar',
				label: 'Календарь',
				path: '/calendar',
				icon: CalendarIcon,
			},
			{
				id: 'notifications',
				label: 'Уведомления',
				path: '/notifications',
				icon: NotificationIcon,
			},
		],
	},
	{
		id: 'bottom',
		items: [
			{
				id: 'settings',
				label: 'Настройки',
				path: '/settings',
				icon: SettingsIcon,
			},
		],
	},
];
