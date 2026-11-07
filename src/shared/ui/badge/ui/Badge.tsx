import type { BadgeProps } from '@/shared/ui/badge/types';
import './badge.sass';

const Badge = ({ variant, children }: BadgeProps) => {
	return <span className={`badge badge--${variant}`}>{children}</span>;
};

export default Badge;
