import { mockTasks } from '@/entities/tasks';
import type { MyTasksProgressItems } from '@/pages/dashboard/model';
import { LoadingIcon, SearchDocumentIcon, TasksIcon, TickIcon } from '@/shared/ui/icons';

export const myTasksProgress: MyTasksProgressItems[] = [
	{
		id: 1,
		icon: TasksIcon,
		counter: mockTasks.length,
		description: 'Всего задач',
	},
	{
		id: 2,
		icon: LoadingIcon,
		counter: mockTasks.filter((task) => task.status === 'in-progress').length,
		description: 'В процессе',
	},
	{
		id: 3,
		icon: SearchDocumentIcon,
		counter: mockTasks.filter((task) => task.status === 'review').length,
		description: 'На проверке',
	},
	{
		id: 4,
		icon: TickIcon,
		counter: mockTasks.filter((task) => task.status === 'completed').length,
		description: 'Завершено',
	},
];
