import type { Position } from '@/entities/user/model';

export type Weekday = {
	id: string;
	weekDay: string;
};

export type CalendarDay = {
	id: string;
	date: string;
	day: number;
	isToday: boolean;
	isCurrentMonth: boolean;
	position?: Position[];
};

export type CalendarPositions = Record<string, Position[]>;
