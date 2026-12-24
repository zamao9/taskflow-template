import { Avatar } from '@/shared/ui/avatar';
import type { CurrentUser } from '@/entities/user/ui/user-profile/types';
import useMediaQuery from '@/shared/lib/hooks/use-media-query';
import './user-profile.sass';

type UserProfileProps = {
	user: CurrentUser;
};

const UserProfile = ({ user }: UserProfileProps) => {
	const isTablet = useMediaQuery('(min-width: 701px)');

	return (
		<div className='user-profile'>
			{/* Аватарка */}
			<Avatar src={user.avatar} alt='' size={50} className='user-profile__avatar' />

			{/* Имя и должность */}
			{isTablet && (
				<div className='user-profile__data'>
					<span className='user-profile__name'>{user.name}</span>
					<span className='user-profile__role'>{user.role}</span>
				</div>
			)}

			{/* Иконка стрелочки */}
			{/* {!isTablet && <ArrowDownIcon />} */}
		</div>
	);
};

export default UserProfile;
