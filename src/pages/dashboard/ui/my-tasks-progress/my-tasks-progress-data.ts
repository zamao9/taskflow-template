import type { MyTasksProgressItems } from '@/pages/dashboard/model';
import { LoadingIcon, SearchDocumentIcon, TasksIcon, TickIcon } from '@/shared/ui/icons';

export const myTasksProgress: MyTasksProgressItems[] = [
	{
		id: 1,
		icon: TasksIcon,
		counter: 12,
		description: 'Всего задач',
	},
	{
		id: 2,
		icon: LoadingIcon,
		counter: 5,
		description: 'В процессе',
	},
	{
		id: 3,
		icon: SearchDocumentIcon,
		counter: 3,
		description: 'На проверке',
	},
	{
		id: 4,
		icon: TickIcon,
		counter: 6,
		description: 'Завершено',
	},
];
