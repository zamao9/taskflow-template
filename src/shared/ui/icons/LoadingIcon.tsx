import type { IconProps } from './types';
import './icons.sass';

const LoadingIcon = ({ width = 24, height = 24, className }: IconProps) => {
	return (
		<svg
			width={width}
			height={height}
			viewBox='0 0 24 24'
			className={`icon ${className ?? ''}`}
			fill='none'
			xmlns='http://www.w3.org/2000/svg'
		>
			<path
				d='M21.0007 13.6982C20.0707 18.3282 15.6307 21.6882 10.5807 20.8682C6.79066 20.2582 3.74066 17.2082 3.12066 13.4182C2.31066 8.38824 5.65066 3.94824 10.2607 3.00824'
				strokeWidth='1.5'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke='currentColor'
			/>
		</svg>
	);
};

export default LoadingIcon;
