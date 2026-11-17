import type { Position } from '@/entities/user/model';

export type DifficultyBadgeVariant = 'low' | 'medium' | 'high';

export type BadgeProps = {
	variant: Position | DifficultyBadgeVariant;
	children: string;
};
