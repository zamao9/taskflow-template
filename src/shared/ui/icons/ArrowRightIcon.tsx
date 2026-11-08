import type { IconProps } from './types';
import './icons.sass';

const ArrowRightIcon = ({ width = 24, height = 24, className }: IconProps) => {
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
				d='M8.45123 19.92L14.9712 13.4C15.7412 12.63 15.7412 11.37 14.9712 10.6L8.45123 4.07999'
				strokeWidth='1.5'
				strokeMiterlimit='10'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke='currentColor'
			/>
		</svg>
	);
};

export default ArrowRightIcon;
