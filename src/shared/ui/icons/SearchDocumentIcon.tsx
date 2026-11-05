import type { IconProps } from './types';
import './icons.sass';

const SearchDocumentIcon = ({ width = 24, height = 24, className }: IconProps) => {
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
				d='M22 10V15C22 20 20 22 15 22H9C4 22 2 20 2 15V9C2 4 4 2 9 2H14'
				strokeWidth='1.5'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke='currentColor'
			/>
			<path
				d='M22 10H18C15 10 14 9 14 6V2L22 10Z'
				strokeWidth='1.5'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke='currentColor'
			/>
			<path
				d='M14.9 15.2C14.9 16.9673 13.4673 18.4 11.7 18.4C9.93269 18.4 8.5 16.9673 8.5 15.2C8.5 13.4327 9.93269 12 11.7 12C13.4673 12 14.9 13.4327 14.9 15.2Z'
				strokeWidth='1.5'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke='currentColor'
			/>
			<path
				d='M15.5 19L14.5 18'
				strokeWidth='1.5'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke='currentColor'
			/>
		</svg>
	);
};

export default SearchDocumentIcon;
