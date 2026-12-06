import type { AvatarProps } from '../types';
import './avatar.sass';

const Avatar = ({ src, alt, size = 24, className }: AvatarProps) => {
	return (
		<div className={`avatar ${className ?? ''}`} style={{ width: size, height: size }}>
			{src && <img src={src} alt={alt} />}
		</div>
	);
};

export default Avatar;
