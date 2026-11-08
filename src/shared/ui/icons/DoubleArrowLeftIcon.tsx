import type { IconProps } from './types';
import './icons.sass';

const DoubleArrowLeftIcon = ({ width = 24, height = 24, className }: IconProps) => {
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
				d='M13 19.92L6.48003 13.4C5.71003 12.63 5.71003 11.37 6.48003 10.6L13 4.07999'
				strokeWidth='1.5'
				strokeMiterlimit='10'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke='currentColor'
			/>
			<path
				d='M18.0975 19.92L11.5775 13.4C10.8075 12.63 10.8075 11.37 11.5775 10.6L18.0975 4.07999'
				strokeWidth='1.5'
				strokeMiterlimit='10'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke='currentColor'
			/>
		</svg>
	);
};

export default DoubleArrowLeftIcon;
