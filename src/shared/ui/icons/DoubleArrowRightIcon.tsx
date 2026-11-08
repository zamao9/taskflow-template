import type { IconProps } from './types';
import './icons.sass';

const DoubleArrowRightIcon = ({ width = 24, height = 24, className }: IconProps) => {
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
				d='M5.90253 19.92L12.4225 13.4C13.1925 12.63 13.1925 11.37 12.4225 10.6L5.90253 4.07999'
				strokeWidth='1.5'
				strokeMiterlimit='10'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke='currentColor'
			/>
			<path
				d='M11 19.92L17.52 13.4C18.29 12.63 18.29 11.37 17.52 10.6L11 4.07999'
				strokeWidth='1.5'
				strokeMiterlimit='10'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke='currentColor'
			/>
		</svg>
	);
};

export default DoubleArrowRightIcon;
