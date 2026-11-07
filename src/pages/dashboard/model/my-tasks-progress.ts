import type { IconProps } from '@/shared/ui/icons/types';
import type { ComponentType } from 'react';

export type MyTasksProgressItems = {
	id: number;
	icon: ComponentType<IconProps>;
	counter: number;
	description: string;
};
