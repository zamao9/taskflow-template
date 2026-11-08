import { useState } from 'react';

export const usePagination = <T>(items: T[], itemsPerPage: number) => {
	const [currentPage, setCurrentPage] = useState(1);

	const totalPages = Math.ceil(items.length / itemsPerPage);

	const safeCurrentPage = Math.min(Math.max(currentPage, 1), Math.max(totalPages, 1));

	const startIndex = (safeCurrentPage - 1) * itemsPerPage;

	const paginatedItems = items.slice(startIndex, startIndex + itemsPerPage);

	return {
		currentPage: safeCurrentPage,
		totalPages,
		paginatedItems,
		setCurrentPage,
	};
};
