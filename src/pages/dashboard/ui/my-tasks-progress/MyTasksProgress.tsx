import { myTasksProgress } from '@/pages/dashboard/ui/my-tasks-progress/my-tasks-progress-data';
import './my-tasks-progress.sass';

const MyTasksProgress = () => {
	return (
		<ul className='my-tasks-progress'>
			{/* Элемент прогресса */}
			{myTasksProgress.map((element) => {
				const Icon = element.icon;

				return (
					<li className='my-tasks-progress__item' key={element.id}>
						{/* Иконка элемента прогресса */}
						<div className='my-tasks-progress__icon'>
							<Icon />
						</div>

						{/* Контент элемента */}
						<div className='my-tasks-progress__content'>
							{/* Количество заданий */}
							<span className='title my-tasks-progress__title'>{element.counter}</span>
							{/* Описание */}
							<span className='my-tasks-progress__description'>{element.description}</span>
						</div>
					</li>
				);
			})}
		</ul>
	);
};

export default MyTasksProgress;
