import type { IconProps } from './types';
import './icons.sass';

const CrownIcon = ({ width = 24, height = 24, className }: IconProps) => {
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
				d='M2 15.2862V5.70624C2 4.37624 2.77 4.05624 3.71 4.99624L6.3 7.58624C6.69 7.97624 7.33 7.97624 7.71 7.58624L11.29 3.99624C11.68 3.60624 12.32 3.60624 12.7 3.99624L16.29 7.58624C16.68 7.97624 17.32 7.97624 17.7 7.58624L20.29 4.99624C21.23 4.05624 22 4.37624 22 5.70624V15.2962C22 18.2962 20 20.2962 17 20.2962H7C4.24 20.2862 2 18.0462 2 15.2862Z'
				strokeWidth='1.5'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke='currentColor'
			/>
		</svg>
	);
};

export default CrownIcon;
