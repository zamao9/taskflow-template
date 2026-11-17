import { Avatar } from '@/shared/ui/avatar';
import type { User } from '@/entities/user/model';
import './user-avatars.sass';

type UserAvatarsProps = {
	users: User[];
	maxVisible?: number;
};

const UserAvatars = ({ users, maxVisible = 3 }: UserAvatarsProps) => {
	const visibleUsers = users.slice(0, maxVisible);
	const hiddenCount = users.length - visibleUsers.length;

	return (
		<div className='user-avatars'>
			{/* Список участников */}
			<ul className='user-avatars__list'>
				{/* Элемент списка участников */}
				{visibleUsers.map((user) => (
					<li className='user-avatars__item' key={user.id}>
						<Avatar src={user.avatar} alt={user.name} size={40} />
					</li>
				))}
			</ul>

			{/* Счетчик не отображенных участников */}
			{hiddenCount > 0 && <span className='user-avatars__counter'>+ {hiddenCount}</span>}
		</div>
	);
};

export default UserAvatars;
