import dmitriKuznetsov from '../../../shared/assets/avatars/dmitry-kuznetsov.jpg';
import alexeiPetrov from '../../../shared/assets/avatars/alexei-petrov.jpg';
import ekaterinaSokolova from '../../../shared/assets/avatars/ekaterina-sokolova.jpg';
import mariaIvanova from '../../../shared/assets/avatars/maria-ivanova.jpg';
import type { User } from '@/entities/user/model/types';

export const mockParticipants: User[] = [
	{
		id: '2',
		name: 'Дмитрий Кузнецов',
		role: 'Backend Developer',
		avatar: dmitriKuznetsov,
	},
	{
		id: '1',
		name: 'Алексей Петров',
		role: 'Frontend Developer',
		avatar: alexeiPetrov,
	},
	{
		id: '3',
		name: 'Екатерина Соколова',
		role: 'DevOps Engineer',
		avatar: ekaterinaSokolova,
	},
	{
		id: '4',
		name: 'Мария Иванова',
		role: 'Ui/Ux Designer',
		avatar: mariaIvanova,
	},
];
