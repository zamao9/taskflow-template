import type { UpcomingTask } from './types';

// Сортировка по возрастанию даты и времени
export const sortUpcomingTasks = (tasks: UpcomingTask[]) => {
	return [...tasks].sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
};

// Форматирование даты и времени
export const formatUpcomingTaskDate = (date: string) => {
	const taskDate = new Date(date);

	if (Number.isNaN(taskDate.getTime())) return '';

	const now = new Date();

	const isSameDay =
		taskDate.getFullYear() === now.getFullYear() &&
		taskDate.getMonth() === now.getMonth() &&
		taskDate.getDate() === now.getDate();

	const tomorrow = new Date(now);
	tomorrow.setDate(now.getDate() + 1);

	const isTomorrow =
		taskDate.getFullYear() === tomorrow.getFullYear() &&
		taskDate.getMonth() === tomorrow.getMonth() &&
		taskDate.getDate() === tomorrow.getDate();

	const time = taskDate.toLocaleTimeString('ru-RU', {
		hour: '2-digit',
		minute: '2-digit',
	});

	if (isSameDay) return `Сегодня, ${time}`;
	if (isTomorrow) return `Завтра, ${time}`;

	const dateLabel = taskDate.toLocaleDateString('ru-RU', {
		day: 'numeric',
		month: 'long',
	});

	return `${dateLabel}, ${time}`;
};
