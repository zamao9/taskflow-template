import { ShowMore } from '@/shared/ui/show-more';
import TasksStatusTabs from '@/pages/dashboard/ui/my-tasks/ui/TasksStatusTabs';
import { useState } from 'react';
import MyTasksList from '@/pages/dashboard/ui/my-tasks/ui/MyTasksList';
import './my-tasks.sass';
import type { TasksStatusFilter } from '@/pages/dashboard/ui/my-tasks/model/types';

const MyTasks = () => {
	const [activeStatus, setActiveStatus] = useState<TasksStatusFilter>('all');

	const handleStatusChange = (status: TasksStatusFilter) => {
		setActiveStatus(status);
	};

	return (
		<div className='my-tasks'>
			{/* Хэдер моих задач */}
			<div className='my-tasks__header'>
				{/* Титульник и ссылка */}
				<div className='my-tasks__link-wrapper'>
					<h2 className='title subtitle'>Мои задачи</h2>
					<ShowMore to='/' />
				</div>

				{/* Статус табы */}
				<TasksStatusTabs activeStatus={activeStatus} onChange={handleStatusChange} />
			</div>

			{/* Разделительная линия */}
			<div className='dividing-line'></div>

			{/* Списки моих задач */}
			<MyTasksList activeStatus={activeStatus} />
		</div>
	);
};

export default MyTasks;
