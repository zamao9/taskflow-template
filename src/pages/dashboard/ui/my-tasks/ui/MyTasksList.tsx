import { ClockIcon, TickIcon } from '@/shared/ui/icons';
import { Badge } from '@/shared/ui/badge';
import './my-tasks-list.sass';
import { mockTasks } from '@/entities/tasks';
import { formatTaskDeadline } from '@/pages/dashboard/ui/my-tasks/model/format-tasks-deadline';
import type { TasksStatusFilter } from '@/pages/dashboard/ui/my-tasks/model/types';
import { Fragment, useEffect, useState } from 'react';
import { usePagination } from '@/shared/lib/hooks/usePagination';
import { Pagination } from '@/shared/ui/pagination';
import { EmptyState } from '@/shared/ui/empty-state';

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

	const {
		currentPage,
		totalPages,
		paginatedItems: paginatedTasks,
		setCurrentPage,
	} = usePagination(sortedTasks, 3);

	useEffect(() => {
		setCurrentPage(1);
	}, [activeStatus, setCurrentPage]);

	return (
		<>
			{sortedTasks.length > 0 ? (
				<ul className='my-tasks-list'>
					{/* Элементы списка задач */}
					{paginatedTasks.map((element, index) => (
						<Fragment key={element.id}>
							<li
								className={`my-tasks-list__items ${element.status === 'completed' ? 'is-completed ' : ''}`}
							>
								<div className='my-tasks-list__wrapper'>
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
											<Badge
												variant={element.position}
												children={positionLabels[element.position]}
											/>

											{/* Дата и время */}
											<time className='my-tasks-list__date' dateTime={element.dueDate}>
												{formatTaskDeadline(element.dueDate)}
											</time>
										</div>
									</div>
								</div>

								{/* Бэйдж сложности задачи */}
								<Badge
									variant={element.difficulty}
									children={difficultyLabels[element.difficulty]}
								/>
							</li>

							{/* Разделительная линия */}
							{(index !== paginatedTasks.length - 1 || totalPages > 1) && (
								<div className='dividing-line'></div>
							)}
						</Fragment>
					))}
				</ul>
			) : (
				<EmptyState message='В данный момент нет записей о моих задачах.' />
			)}

			{/* Пагинация для моих задач */}
			{totalPages > 1 && (
				<Pagination
					currentPage={currentPage}
					totalPages={totalPages}
					onPageChange={setCurrentPage}
				/>
			)}
		</>
	);
};

export default MyTasksList;
