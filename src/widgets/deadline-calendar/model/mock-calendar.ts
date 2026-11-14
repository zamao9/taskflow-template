import type { CalendarPositions, Weekday } from './types';

export const weekdays: Weekday[] = [
	{ id: '1', weekDay: 'Пн' },
	{ id: '2', weekDay: 'Вт' },
	{ id: '3', weekDay: 'Ср' },
	{ id: '4', weekDay: 'Чт' },
	{ id: '5', weekDay: 'Пт' },
	{ id: '6', weekDay: 'Сб' },
	{ id: '7', weekDay: 'Вс' },
];

export const calendarPositions: CalendarPositions = {
	'2026-11-02': ['devops'],
	'2026-11-03': ['frontend', 'backend', 'devops'],
	'2026-11-04': ['backend'],
	'2026-11-05': ['frontend', 'devops'],
	'2026-11-06': ['frontend'],
	'2026-11-09': ['devops'],
	'2026-11-10': ['frontend', 'backend'],
	'2026-11-11': ['backend'],
	'2026-11-12': ['frontend', 'backend', 'devops'],
	'2026-11-13': ['frontend'],
	'2026-11-16': ['backend'],
	'2026-11-17': ['frontend', 'backend', 'devops'],
	'2026-11-18': ['devops'],
	'2026-11-19': ['frontend', 'backend'],
	'2026-11-20': ['frontend'],
	'2026-11-23': ['backend'],
	'2026-11-24': ['frontend', 'devops'],
	'2026-11-25': ['devops'],
	'2026-11-26': ['frontend', 'backend'],
	'2026-11-27': ['frontend', 'backend', 'devops'],
	'2026-11-30': ['frontend', 'devops'],
	'2026-12-01': ['frontend', 'backend'],
	'2026-12-02': ['frontend', 'backend', 'devops'],
	'2026-12-03': ['frontend', 'devops'],
	'2026-12-04': ['frontend', 'backend', 'devops'],
};
