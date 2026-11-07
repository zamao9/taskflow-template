import { ChevronRightIcon } from '@/shared/ui/icons';
import { Link } from 'react-router';
import type { ReactNode } from 'react';
import './show-more.sass';

type ShowMoreProps = {
	to: string;
	children?: ReactNode;
};

const ShowMore = ({ to, children = 'Показать еще' }: ShowMoreProps) => {
	return (
		<Link to={to} className='show-more'>
			<span className='show-more__text'>{children}</span>
			<ChevronRightIcon width={14} height={14} className='show-more__icon' />
		</Link>
	);
};

export default ShowMore;
