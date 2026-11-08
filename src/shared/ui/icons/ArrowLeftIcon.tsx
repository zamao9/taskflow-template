import type { IconProps } from './types';
import './icons.sass';

const ArrowLeftIcon = ({ width = 24, height = 24, className }: IconProps) => {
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
				d='M15.5487 19.92L9.02873 13.4C8.25873 12.63 8.25873 11.37 9.02873 10.6L15.5487 4.07999'
				strokeWidth='1.5'
				strokeMiterlimit='10'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke='currentColor'
			/>
		</svg>
	);
};

export default ArrowLeftIcon;
