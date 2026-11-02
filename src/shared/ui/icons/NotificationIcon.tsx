import type { IconProps } from './types';
import './icons.sass';

const NotificationIcon = ({ width = 24, height = 24, className }: IconProps) => {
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
				d='M12.0247 2.90997C8.71473 2.90997 6.02473 5.59997 6.02473 8.90997V11.8C6.02473 12.41 5.76473 13.34 5.45473 13.86L4.30473 15.77C3.59473 16.95 4.08473 18.26 5.38473 18.7C9.69473 20.14 14.3447 20.14 18.6547 18.7C19.8647 18.3 20.3947 16.87 19.7347 15.77L18.5847 13.86C18.2847 13.34 18.0247 12.41 18.0247 11.8V8.90997C18.0247 5.60997 15.3247 2.90997 12.0247 2.90997Z'
				strokeWidth='1.5'
				strokeMiterlimit='10'
				strokeLinecap='round'
				stroke='currentColor'
			/>
			<path
				d='M13.8746 3.2C13.5646 3.11 13.2446 3.04 12.9146 3C11.9546 2.88 11.0346 2.95 10.1746 3.2C10.4646 2.46 11.1846 1.94 12.0246 1.94C12.8646 1.94 13.5846 2.46 13.8746 3.2Z'
				strokeWidth='1.5'
				strokeMiterlimit='10'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke='currentColor'
			/>
			<path
				d='M15.0247 19.06C15.0247 20.71 13.6747 22.06 12.0247 22.06C11.2047 22.06 10.4447 21.72 9.90466 21.18C9.36466 20.64 9.02466 19.88 9.02466 19.06'
				strokeWidth='1.5'
				strokeMiterlimit='10'
				stroke='currentColor'
			/>
		</svg>
	);
};

export default NotificationIcon;
