export type Weekday = {
	id: string;
	weekDay: string;
};

export type TaskPosition = 'frontend' | 'backend' | 'devops';

export type CalendarDay = {
	id: string;
	date: string;
	day: number;
	isToday: boolean;
	isCurrentMonth: boolean;
	position?: TaskPosition[];
};

export type CalendarPositions = Record<string, TaskPosition[]>;
