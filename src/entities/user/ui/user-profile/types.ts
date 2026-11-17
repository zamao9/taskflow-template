import type { User } from '@/entities/user/model';

export type CurrentUser = User & {
	name: string;
	role: string;
};
