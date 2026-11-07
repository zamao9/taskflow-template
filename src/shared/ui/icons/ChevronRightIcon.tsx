import type { IconProps } from './types';
import './icons.sass';

const ChevronRightIcon = ({ width = 24, height = 24, className }: IconProps) => {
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
				d='M14.4298 5.92999L20.4998 12L14.4298 18.07'
				strokeWidth='1.5'
				strokeMiterlimit='10'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke='currentColor'
			/>
			<path
				d='M3.50012 12H20.3301'
				strokeWidth='1.5'
				strokeMiterlimit='10'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke='currentColor'
			/>
		</svg>
	);
};

export default ChevronRightIcon;
