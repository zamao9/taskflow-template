export type PositionBadgeVariant = 'frontend' | 'backend' | 'devops';

export type DifficultyBadgeVariant = 'low' | 'medium' | 'high';

export type BadgeProps = {
	variant: PositionBadgeVariant | DifficultyBadgeVariant;
	children: string;
};
