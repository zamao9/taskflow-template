import type { ComponentType } from 'react';
import type { IconProps } from '../../../shared/ui/icons/types';

export type NavigationItem = {
	id: string;
	label: string;
	path: string;
	icon: ComponentType<IconProps>;
};

export type NavigationGroup = {
	id: string;
	items: NavigationItem[];
};
