const getPluralForm = (value: number, forms: [string, string, string]) => {
	const lastTwoDigits = value % 100;
	const lastDigit = value % 10;

	if (lastTwoDigits >= 11 && lastTwoDigits <= 14) return forms[2];
	if (lastDigit === 1) return forms[0];
	if (lastDigit >= 2 && lastDigit <= 4) return forms[1];

	return forms[2];
};

export const formatTeamActivityDate = (date: string) => {
	const timestamp = new Date(date).getTime();

	if (Number.isNaN(timestamp)) return '';

	const now = new Date();
	const activityDate = new Date(timestamp);

	if (timestamp > now.getTime()) return '1 мин';

	const minutes = Math.floor((now.getTime() - timestamp) / 60000);

	if (minutes < 60) {
		const value = Math.max(1, minutes);
		return `${value} мин`;
	}

	const hours = Math.floor(minutes / 60);

	if (hours < 24) {
		return `${hours} ${getPluralForm(hours, ['час', 'часа', 'часов'])}`;
	}

	const days = Math.floor(minutes / 1440);

	if (days < 7) {
		return `${days} ${getPluralForm(days, ['день', 'дня', 'дней'])}`;
	}

	// Календарные месяцы
	let months =
		(now.getFullYear() - activityDate.getFullYear()) * 12 +
		now.getMonth() -
		activityDate.getMonth();

	const monthAnniversary = new Date(activityDate);

	const targetMonth = activityDate.getMonth() + months;
	const targetYear = activityDate.getFullYear() + Math.floor(targetMonth / 12);
	const normalizedMonth = targetMonth % 12;

	const lastDayOfMonth = new Date(targetYear, normalizedMonth + 1, 0).getDate();

	monthAnniversary.setFullYear(
		targetYear,
		normalizedMonth,
		Math.min(activityDate.getDate(), lastDayOfMonth),
	);

	if (monthAnniversary > now) {
		months--;
	}

	if (months < 1) {
		const weeks = Math.floor(days / 7);
		return `${weeks} ${getPluralForm(weeks, ['неделю', 'недели', 'недель'])}`;
	}

	if (months < 12) {
		return `${months} ${getPluralForm(months, ['месяц', 'месяца', 'месяцев'])}`;
	}

	const years = Math.floor(months / 12);

	return `${years} ${getPluralForm(years, ['год', 'года', 'лет'])}`;
};
