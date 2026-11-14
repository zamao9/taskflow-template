import { PositionIndicator } from '@/shared/ui/position-indicator';
import './deadline-calendar.sass';
import { ArrowLeftIcon, ArrowRightIcon } from '@/shared/ui/icons';
import { useState } from 'react';
import { calendarPositions, getCalendarDays, weekdays } from '@/widgets/deadline-calendar/model';

const DeadlineCalendar = () => {
	const [currentDate, setCurrentDate] = useState(() => new Date());

	const monthLabel =
		currentDate
			.toLocaleDateString('ru-RU', { month: 'long' })
			.replace(/\.$/, '')
			.replace(/^./, (char) => char.toUpperCase()) + ` ${currentDate.getFullYear()}`;

	const changeMonth = (offset: number) => {
		setCurrentDate((prevDate) => {
			return new Date(prevDate.getFullYear(), prevDate.getMonth() + offset, 1);
		});
	};

	const calendarDays = getCalendarDays(currentDate, calendarPositions);
	return (
		<div className='deadline-calendar'>
			{/* Хэдер календаря */}
			<div className='deadline-calendar__header'>
				<h2 className='title subtitle'>Календарь</h2>
			</div>

			{/* Месяц и год календаря */}
			<div className='deadline-calendar__period'>
				{/* Кнопка переключения месяца */}
				<button
					type='button'
					className='deadline-calendar__button'
					onClick={() => changeMonth(-1)}
					aria-label='Предыдущий месяц'
				>
					<ArrowLeftIcon />
				</button>
				{/* Название месяца и года */}
				<span className='deadline-calendar__period-label'>{monthLabel}</span>
				{/* Кнопка переключения месяца */}
				<button
					type='button'
					className='deadline-calendar__button'
					onClick={() => changeMonth(1)}
					aria-label='Следующий месяц'
				>
					<ArrowRightIcon />
				</button>
			</div>

			{/* Тело календаря */}
			<div className='deadline-calendar__body'>
				{/* Список дней недели */}
				<ul className='deadline-calendar__weekdays-list'>
					{/* Элементы списка */}
					{weekdays.map((element) => (
						<li className='deadline-calendar__weekdays-item' key={element.id}>
							<span>{element.weekDay}</span>
						</li>
					))}
				</ul>

				{/* Сетка календарных дней */}
				<ul className='deadline-calendar__days-list'>
					{/* Элементы сетки */}
					{calendarDays.map((element) => (
						<li
							className={`deadline-calendar__days-item ${
								!element.isCurrentMonth ? 'deadline-calendar__days-item--outside' : ''
							} ${element.isToday ? 'deadline-calendar__days-item--today' : ''}`}
							key={element.id}
						>
							<span>{element.day}</span>

							{/* Обертка для индикаторов должности */}
							<div className='deadline-calendar__indicators'>
								{element.position?.map((position) => (
									<PositionIndicator
										key={`${element.id}-${position}`}
										position={position}
										size={4}
									/>
								))}
							</div>
						</li>
					))}
				</ul>
			</div>
		</div>
	);
};

export default DeadlineCalendar;
