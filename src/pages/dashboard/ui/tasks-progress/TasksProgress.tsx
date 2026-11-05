import './tasks-progress.sass';
import { tasksProgress } from '@/pages/dashboard/ui/tasks-progress/tasks-progress-data';

const TasksProgress = () => {
	return (
		<ul className='tasks-progress'>
			{/* Элемент прогресса */}
			{tasksProgress.map((element) => {
				const Icon = element.icon;

				return (
					<li className='tasks-progress__item' key={element.id}>
						{/* Иконка элемента прогресса */}
						<div className='tasks-progress__icon'>
							<Icon />
						</div>

						{/* Контент элемента */}
						<div className='tasks-progress__content'>
							{/* Количество заданий */}
							<span className='title'>{element.counter}</span>
							{/* Описание */}
							<span>{element.description}</span>
						</div>
					</li>
				);
			})}
		</ul>
	);
};

export default TasksProgress;
