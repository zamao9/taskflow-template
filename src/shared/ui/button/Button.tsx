import { type ReactNode } from 'react';
import './button.sass';

type ButtonProps = {
	children: ReactNode;
	disabled?: boolean;
};

const Button = ({ children, disabled }: ButtonProps) => {
	return (
		<button type='button' className='button' disabled={disabled}>
			{children}
		</button>
	);
};

export default Button;
