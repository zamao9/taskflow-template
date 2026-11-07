import type { TaskStatus } from '@/entities/tasks';

export type TasksStatusFilter = 'all' | TaskStatus;

export type TasksStatusTabsProps = {
	activeStatus: TasksStatusFilter;
	onChange: (status: TasksStatusFilter) => void;
};
