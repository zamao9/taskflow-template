import { type ComponentPropsWithoutRef } from 'react';
import './button.sass';

type ButtonProps = ComponentPropsWithoutRef<'button'>;

const Button = ({ children, className, type = 'button', ...props }: ButtonProps) => {
	return (
		<button type={type} className={['button', className].filter(Boolean).join(' ')} {...props}>
			{children}
		</button>
	);
};

export default Button;
