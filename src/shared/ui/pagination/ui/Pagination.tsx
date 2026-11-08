import {
	ArrowLeftIcon,
	ArrowRightIcon,
	DoubleArrowLeftIcon,
	DoubleArrowRightIcon,
} from '@/shared/ui/icons';
import './pagination.sass';
import type { PaginationProps } from '@/shared/ui/pagination/model/types';

const Pagination = ({ currentPage, totalPages, onPageChange }: PaginationProps) => {
	const isFirstPage = currentPage === 1;
	const isLastPage = currentPage === totalPages;

	return (
		<div className='pagination'>
			{/* Кнопка возврат на первую страницу */}
			<button
				type='button'
				className='pagination__button'
				disabled={isFirstPage}
				onClick={() => onPageChange(1)}
				aria-label='Перейти на первую страницу'
			>
				<DoubleArrowLeftIcon />
			</button>
			{/* Кнопка возврат на предыдущую страницу */}
			<button
				type='button'
				className='pagination__button'
				disabled={isFirstPage}
				onClick={() => onPageChange(currentPage - 1)}
				aria-label='Предыдущая страница'
			>
				<ArrowLeftIcon />
			</button>

			{/* Счетчик страниц */}
			<div className='pagination__counter'>
				<span>
					{currentPage} / {totalPages}
				</span>
			</div>

			{/* Кнопка переход на последнюю страницу */}
			<button
				type='button'
				className='pagination__button'
				disabled={isLastPage}
				onClick={() => onPageChange(currentPage + 1)}
				aria-label='Следующая страница'
			>
				<ArrowRightIcon />
			</button>
			{/* Кнопка переход на следующую страницу */}
			<button
				type='button'
				className='pagination__button'
				disabled={isLastPage}
				onClick={() => onPageChange(totalPages)}
				aria-label='Перейти на последнюю страницу'
			>
				<DoubleArrowRightIcon />
			</button>
		</div>
	);
};

export default Pagination;
