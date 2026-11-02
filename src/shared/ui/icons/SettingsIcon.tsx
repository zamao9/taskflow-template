import type { IconProps } from './types';
import './icons.sass';

const SettingsIcon = ({ width = 24, height = 24, className }: IconProps) => {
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
				d='M14.995 12C14.995 13.6569 13.6518 15 11.995 15C10.3381 15 8.995 13.6569 8.995 12C8.995 10.3431 10.3381 9 11.995 9C13.6518 9 14.995 10.3431 14.995 12Z'
				strokeWidth='1.5'
				strokeMiterlimit='10'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke='currentColor'
			/>
			<path
				d='M1.995 12.88V11.12C1.995 10.08 2.845 9.22 3.895 9.22C5.705 9.22 6.445 7.94 5.535 6.37C5.015 5.47 5.32499 4.3 6.23499 3.78L7.96499 2.79C8.75499 2.32 9.775 2.6 10.245 3.39L10.355 3.58C11.255 5.15 12.735 5.15 13.645 3.58L13.755 3.39C14.225 2.6 15.245 2.32 16.035 2.79L17.765 3.78C18.675 4.3 18.985 5.47 18.465 6.37C17.555 7.94 18.295 9.22 20.105 9.22C21.145 9.22 22.005 10.07 22.005 11.12V12.88C22.005 13.92 21.155 14.78 20.105 14.78C18.295 14.78 17.555 16.06 18.465 17.63C18.985 18.54 18.675 19.7 17.765 20.22L16.035 21.21C15.245 21.68 14.225 21.4 13.755 20.61L13.645 20.42C12.745 18.85 11.265 18.85 10.355 20.42L10.245 20.61C9.775 21.4 8.75499 21.68 7.96499 21.21L6.23499 20.22C5.32499 19.7 5.015 18.53 5.535 17.63C6.445 16.06 5.705 14.78 3.895 14.78C2.845 14.78 1.995 13.92 1.995 12.88Z'
				strokeWidth='1.5'
				strokeMiterlimit='10'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke='currentColor'
			/>
		</svg>
	);
};

export default SettingsIcon;
