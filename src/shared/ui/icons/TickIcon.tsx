import type { IconProps } from './types';
import './icons.sass';

const TickIcon = ({ width = 24, height = 24, className }: IconProps) => {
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
				d='M12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22Z'
				className='tick-icon-circle'
				strokeWidth='1.5'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke='currentColor'
			/>
			<path
				className='tick-icon-check'
				d='M7.75 12L10.58 14.83L16.25 9.16998'
				strokeWidth='1.5'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke='currentColor'
			/>
		</svg>
	);
};

export default TickIcon;
