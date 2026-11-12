import type { UpcomingTask } from './types';

export const mockUpcomingTasks: UpcomingTask[] = [
	{
		id: 'upcoming-1',
		description: 'Реализация авторизации и аутентификации пользователей.',
		dueDate: '2026-11-12T12:00:00',
		position: 'backend',
	},
	{
		id: 'upcoming-2',
		description: 'Настройка CI/CD для автоматического деплоя.',
		dueDate: '2026-11-12T17:30:00',
		position: 'devops',
	},
	{
		id: 'upcoming-3',
		description: 'Исправление UI-багов и оптимизация производительности сайта.',
		dueDate: '2026-11-13T12:00:00',
		position: 'frontend',
	},
];
