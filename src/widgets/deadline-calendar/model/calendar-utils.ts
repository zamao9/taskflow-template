import type { CalendarDay, CalendarPositions } from './types';

export const getCalendarDays = (
	currentDate: Date,
	positions: CalendarPositions = {},
): CalendarDay[] => {
	const year = currentDate.getFullYear();
	const month = currentDate.getMonth();

	const firstDay = new Date(year, month, 1);
	const startOffset = (firstDay.getDay() + 6) % 7;
	const startDate = new Date(year, month, 1 - startOffset);

	const totalDays = 42;
	const today = new Date();

	return Array.from({ length: totalDays }, (_, index) => {
		const date = new Date(
			startDate.getFullYear(),
			startDate.getMonth(),
			startDate.getDate() + index,
		);

		const dateKey = [
			date.getFullYear(),
			String(date.getMonth() + 1).padStart(2, '0'),
			String(date.getDate()).padStart(2, '0'),
		].join('-');

		return {
			id: dateKey,
			date: dateKey,
			day: date.getDate(),
			isCurrentMonth: date.getMonth() === month,
			isToday:
				date.getFullYear() === today.getFullYear() &&
				date.getMonth() === today.getMonth() &&
				date.getDate() === today.getDate(),
			...(positions[dateKey] && {
				position: positions[dateKey],
			}),
		};
	});
};
