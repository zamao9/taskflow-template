export type TaskStatus = 'in-progress' | 'review' | 'completed';
export type TaskPosition = 'frontend' | 'backend' | 'devops';
export type TaskDifficulty = 'low' | 'medium' | 'high';

export type Task = {
	id: string;
	description: string;
	dueDate: string;
	status: TaskStatus;
	position: TaskPosition;
	difficulty: TaskDifficulty;
};

export type UpcomingTask = {
	id: string;
	description: string;
	dueDate: string;
	position: TaskPosition;
};
