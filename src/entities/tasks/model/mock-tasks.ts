import type { Task } from './types';

export const mockTasks: Task[] = [
	{
		id: 'task-1',
		description: 'Исправление UI-багов и оптимизация производительности сайта.',
		dueDate: '2026-11-07T18:00:00',
		status: 'in-progress',
		position: 'frontend',
		difficulty: 'high',
	},
	{
		id: 'task-2',
		description: 'Создать компонент карточки проекта.',
		dueDate: '2026-11-08T15:30:00',
		status: 'review',
		position: 'frontend',
		difficulty: 'medium',
	},
	{
		id: 'task-3',
		description: 'Интеграция API и отображение данных на страницах.',
		dueDate: '2026-11-12T12:00:00',
		status: 'completed',
		position: 'frontend',
		difficulty: 'low',
	},
];
