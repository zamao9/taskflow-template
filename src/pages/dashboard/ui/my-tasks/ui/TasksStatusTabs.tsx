import type { TasksStatusTabsProps } from '@/pages/dashboard/ui/my-tasks/model/types';
import { tasksStatusTabs } from '@/pages/dashboard/ui/my-tasks/model/tasks-status-tabs';
import './tasks-status-tabs.sass';

const TasksStatusTabs = ({ activeStatus, onChange }: TasksStatusTabsProps) => {
	return (
		<ul className='tasks-status-tabs'>
			{/* Элементы статус табов */}
			{tasksStatusTabs.map((element) => (
				<li key={element.id}>
					<button
						type='button'
						className={`tasks-status-tabs__button ${
							activeStatus === element.id ? 'is-active' : ''
						}`}
						aria-pressed={activeStatus === element.id}
						onClick={() => onChange(element.id)}
					>
						{element.title}
					</button>
				</li>
			))}
		</ul>
	);
};

export default TasksStatusTabs;
