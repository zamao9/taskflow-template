import type { User } from '../model';
import { Avatar } from '@/shared/ui/avatar';
import { ArrowDownIcon } from '@/shared/ui/icons';
import './user-profile.sass';

type UserProfileProps = {
	user: User;
};

const UserProfile = ({ user }: UserProfileProps) => {
	return (
		<div className='user-profile'>
			{/* Аватарка */}
			<Avatar src={user.avatar} alt='' size={50} />

			{/* Имя и должность */}
			<div className='user-profile__data'>
				<span className='user-profile__name'>{user.name}</span>
				<span>{user.role}</span>
			</div>

			{/* Иконка стрелочки */}
			<ArrowDownIcon />
		</div>
	);
};

export default UserProfile;
