import type { TasksStatusFilter } from '@/pages/dashboard/ui/my-tasks/model/types';

type TasksStatusTab = {
	id: TasksStatusFilter;
	title: string;
};

export const tasksStatusTabs: TasksStatusTab[] = [
	{ id: 'all', title: 'Все' },
	{ id: 'review', title: 'На проверке' },
	{ id: 'completed', title: 'Завершённые' },
];
