import type { TeamActivityItem } from '@/entities/team-activity/model/types';
import mariaIvanova from '../../../shared/assets/avatars/maria-ivanova.jpg';
import dmitriKuznetsov from '../../../shared/assets/avatars/dmitry-kuznetsov.jpg';
import alexeyPetrov from '../../../shared/assets/avatars/alexei-petrov.jpg';
import ekaterinaSokolova from '../../../shared/assets/avatars/ekaterina-sokolova.jpg';

export const mockTeamActivity: TeamActivityItem[] = [
	{
		id: 'teamate-1',
		avatar: mariaIvanova,
		userName: 'Мария Иванова',
		description: 'добавила комментарий к задаче «Реализовать авторизацию через JWT».',
		date: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
	},
	{
		id: 'teamate-2',
		avatar: dmitriKuznetsov,
		userName: 'Дмитрий Кузнецов',
		description: 'изменил статус задачи «Создать компонент карточки проекта» на «В процессе».',
		date: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
	},
	{
		id: 'teamate-3',
		avatar: alexeyPetrov,
		userName: 'Алексей Петров',
		description: 'создал проект «Разработка».',
		date: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
	},
	{
		id: 'teamate-4',
		avatar: ekaterinaSokolova,
		userName: 'Екатерина Соколова',
		description: 'добавила задачу «Добавить фильтрацию задач».',
		date: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
	},
];
