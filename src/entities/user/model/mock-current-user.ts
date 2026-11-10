import type { User } from '@/entities/user/model/user-profile';
import alexeiPetrov from '../../../shared/assets/avatars/alexei-petrov.jpg';

export const mockCurrentUser: User = {
	id: '1',
	name: 'Алексей Петров',
	role: 'Frontend Developer',
	avatar: alexeiPetrov,
};
