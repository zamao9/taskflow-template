import { PositionIndicator } from '@/shared/ui/position-indicator';
import { formatUpcomingTaskDate, mockUpcomingTasks, sortUpcomingTasks } from '@/entities/tasks';
import { mockParticipants, UserAvatars } from '@/entities/user';
import './upcoming-tasks.sass';

const UpcomingTasks = () => {
	const sortedTasks = sortUpcomingTasks(mockUpcomingTasks);

	return (
		<div className='upcoming-tasks'>
			{/* Хэдер ближайших задач */}
			<div className='upcoming-tasks__header'>
				<h2 className='title subtitle'>Ближайшие задачи</h2>
			</div>

			{/* Список ближайших задач */}
			<ul className='upcoming-tasks__list'>
				{/* Элемент списка ближайших задач */}
				{sortedTasks.map((element) => (
					<li className='upcoming-tasks__item' key={element.id}>
						{/* Контент задачи */}
						<div className='upcoming-tasks__content'>
							{/* Индикатор должности */}
							<PositionIndicator position={element.position} size={10} />

							{/* Описание задачи */}
							<p className='upcoming-tasks__description'>{element.description}</p>
						</div>

						{/* Время задачи */}
						<span className='upcoming-tasks__date'> {formatUpcomingTaskDate(element.dueDate)}</span>
					</li>
				))}
			</ul>

			{/* Разделительная линия */}
			<div className='dividing-line'></div>

			{/* Подзаголовок участников проекта */}
			<div className='upcoming-tasks__header'>
				<h2 className='title subtitle'>Участники проекта</h2>
			</div>

			{/* Список участников и количество не отображенных*/}
			<UserAvatars users={mockParticipants} maxVisible={3} />
		</div>
	);
};

export default UpcomingTasks;
