import type { UserAvatarProps } from '../types';
import './user-avatar.sass';

const UserAvatar = ({ src, alt, size = 24 }: UserAvatarProps) => {
	return (
		<div className='user-avatar' style={{ width: size, height: size }}>
			{src && <img src={src} alt={alt} />}
		</div>
	);
};

export default UserAvatar;
