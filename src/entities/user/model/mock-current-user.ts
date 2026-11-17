import type { CurrentUser } from '@/entities/user/ui/user-profile';
import alexeiPetrov from '../../../shared/assets/avatars/alexei-petrov.jpg';

export const mockCurrentUser: CurrentUser = {
	id: '1',
	name: 'Алексей Петров',
	role: 'Frontend Developer',
	avatar: alexeiPetrov,
};
