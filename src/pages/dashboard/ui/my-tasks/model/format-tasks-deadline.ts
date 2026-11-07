export const formatTaskDeadline = (dueDate: string): string => {
	const deadline = new Date(dueDate);

	if (Number.isNaN(deadline.getTime())) {
		return 'Некорректная дата';
	}

	const today = new Date();

	const tomorrow = new Date();
	tomorrow.setDate(today.getDate() + 1);

	const isSameDay = (firstDate: Date, secondDate: Date): boolean => {
		return (
			firstDate.getDate() === secondDate.getDate() &&
			firstDate.getMonth() === secondDate.getMonth() &&
			firstDate.getFullYear() === secondDate.getFullYear()
		);
	};

	const time = new Intl.DateTimeFormat('ru-RU', {
		hour: '2-digit',
		minute: '2-digit',
	}).format(deadline);

	if (isSameDay(deadline, today)) {
		return `Сегодня, ${time}`;
	}

	if (isSameDay(deadline, tomorrow)) {
		return `Завтра, ${time}`;
	}

	const date = new Intl.DateTimeFormat('ru-RU', {
		day: 'numeric',
		month: 'short',
		...(deadline.getFullYear() !== today.getFullYear() && {
			year: 'numeric',
		}),
	})
		.format(deadline)
		.replace(/\.$/, '');

	return `${date}, ${time}`;
};
