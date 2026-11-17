import type { Position } from '@/entities/user/model';

export type TaskStatus = 'in-progress' | 'review' | 'completed';
export type TaskDifficulty = 'low' | 'medium' | 'high';

export type Task = {
	id: string;
	description: string;
	dueDate: string;
	status: TaskStatus;
	position: Position;
	difficulty: TaskDifficulty;
};

export type UpcomingTask = {
	id: string;
	description: string;
	dueDate: string;
	position: Position;
};
