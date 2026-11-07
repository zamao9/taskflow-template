import { ClockIcon, TickIcon } from '@/shared/ui/icons';
import { Badge } from '@/shared/ui/badge';
import './my-tasks-list.sass';
import { mockTasks } from '@/entities/tasks';
import { formatTaskDeadline } from '@/pages/dashboard/ui/my-tasks/model/format-tasks-deadline';
import type { TasksStatusFilter } from '@/pages/dashboard/ui/my-tasks/model/types';
import { useState } from 'react';

const positionLabels = {
	frontend: 'Frontend',
	backend: 'Backend',
	devops: 'DevOps',
} as const;

const difficultyLabels = {
	low: 'Низкий',
	medium: 'Средний',
	high: 'Высокий',
} as const;

type MyTasksListProps = {
	activeStatus: TasksStatusFilter;
};

const MyTasksList = ({ activeStatus }: MyTasksListProps) => {
	const [tasks, setTasks] = useState(mockTasks);

	const handleSubmitForReview = (taskId: string) => {
		setTasks((prevTasks) =>
			prevTasks.map((task) => (task.id === taskId ? { ...task, status: 'review' } : task)),
		);
	};

	const sortedTasks = (
		activeStatus === 'all' ? tasks : tasks.filter((task) => task.status === activeStatus)
	).toSorted((a, b) => {
		// Завершённые задачи отправляем вниз
		if (a.status === 'completed' && b.status !== 'completed') return 1;
		if (a.status !== 'completed' && b.status === 'completed') return -1;

		// Завершённые: от новых дат к старым
		if (a.status === 'completed' && b.status === 'completed') {
			return new Date(b.dueDate).getTime() - new Date(a.dueDate).getTime();
		}

		// Активные: от ближайших дедлайнов к дальним
		return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
	});

	return (
		<ul className='my-tasks-list'>
			{/* Элементы списка задач */}
			{sortedTasks.map((element) => (
				<li
					className={`my-tasks-list__items ${element.status === 'completed' ? 'is-completed' : ''}`}
					key={element.id}
				>
					{/* Иконки "На проверке"/"Выполнено" */}
					{element.status === 'review' ? (
						<ClockIcon className='my-tasks-list__clock-icon' />
					) : element.status === 'completed' ? (
						<TickIcon className='my-tasks-list__tick-icon is-completed' />
					) : (
						<button
							type='button'
							className='my-tasks-list__tick-button'
							onClick={() => handleSubmitForReview(element.id)}
							aria-label='Отправить задачу на проверку'
						>
							<TickIcon className='my-tasks-list__tick-icon' />
						</button>
					)}

					{/* Контент задачи */}
					<div className='my-tasks-list__content'>
						{/* Описание задачи */}
						<p className='my-tasks-list__description'>{element.description}</p>
						{/* Футер контента */}
						<div className='my-tasks-list__footer'>
							{/* Бэйдж должности */}
							<Badge variant={element.position} children={positionLabels[element.position]} />

							{/* Дата и время */}
							<time className='my-tasks-list__date' dateTime={element.dueDate}>
								{formatTaskDeadline(element.dueDate)}
							</time>
						</div>
					</div>

					{/* Бэйдж сложности задачи */}
					<Badge variant={element.difficulty} children={difficultyLabels[element.difficulty]} />
				</li>
			))}
		</ul>
	);
};

export default MyTasksList;
