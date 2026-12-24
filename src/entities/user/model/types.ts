export type Position = 'frontend' | 'backend' | 'devops';

export type User = {
	id: string;
	name?: string;
	avatar?: string;
	position?: Position;
	role?: string;
};
