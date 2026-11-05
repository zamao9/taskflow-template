import type { IconProps } from '@/shared/ui/icons/types';
import type { ComponentType } from 'react';

export type TasksProgressProps = {
	id: number;
	icon: ComponentType<IconProps>;
	counter: number;
	description: string;
};
