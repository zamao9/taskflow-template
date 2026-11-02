import type { IconProps } from './types';
import './icons.sass';

const HomeIcon = ({ width = 24, height = 24, className }: IconProps) => {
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
				d='M9.02 2.83629L3.63 7.03629C2.73 7.73629 2 9.22629 2 10.3563V17.7663C2 20.0863 3.89 21.9863 6.21 21.9863H17.79C20.11 21.9863 22 20.0863 22 17.7763V10.4963C22 9.28629 21.19 7.73629 20.2 7.04629L14.02 2.71629C12.62 1.73629 10.37 1.78629 9.02 2.83629Z'
				strokeWidth='1.5'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke='currentColor'
			/>
			<path
				d='M12 17.9863V14.9863'
				strokeWidth='1.5'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke='currentColor'
			/>
		</svg>
	);
};

export default HomeIcon;
