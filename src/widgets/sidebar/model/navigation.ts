import {
	CalendarIcon,
	FolderIcon,
	HomeIcon,
	NotificationIcon,
	SettingsIcon,
	TasksIcon,
	TeamIcon,
} from '@/shared/ui/icons';

import type { NavigationGroup } from './types';

type NavigationGroups = {
	main: NavigationGroup;
	bottom: NavigationGroup;
};

export const navigationGroups: NavigationGroups = {
	main: {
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

	bottom: {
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
};
