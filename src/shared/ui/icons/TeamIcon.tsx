import type { IconProps } from './types';
import './icons.sass';

const TeamIcon = ({ width = 24, height = 24, className }: IconProps) => {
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
				d='M9.25222 10.965C9.15222 10.955 9.03222 10.955 8.92222 10.965C6.54222 10.885 4.65222 8.935 4.65222 6.535C4.65222 4.085 6.63222 2.095 9.09222 2.095C11.5422 2.095 13.5322 4.085 13.5322 6.535C13.5222 8.935 11.6322 10.885 9.25222 10.965Z'
				strokeWidth='1.5'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke='currentColor'
			/>
			<path
				d='M16.5029 4.095C18.4429 4.095 20.0029 5.665 20.0029 7.595C20.0029 9.485 18.5029 11.025 16.6329 11.095C16.5529 11.085 16.4629 11.085 16.3729 11.095'
				strokeWidth='1.5'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke='currentColor'
			/>
			<path
				d='M4.25238 14.655C1.83238 16.275 1.83238 18.915 4.25238 20.525C7.00238 22.365 11.5124 22.365 14.2624 20.525C16.6824 18.905 16.6824 16.265 14.2624 14.655C11.5224 12.825 7.01238 12.825 4.25238 14.655Z'
				strokeWidth='1.5'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke='currentColor'
			/>
			<path
				d='M18.4327 20.095C19.1527 19.945 19.8327 19.655 20.3927 19.225C21.9527 18.055 21.9527 16.125 20.3927 14.955C19.8427 14.535 19.1727 14.255 18.4627 14.095'
				strokeWidth='1.5'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke='currentColor'
			/>
		</svg>
	);
};

export default TeamIcon;
