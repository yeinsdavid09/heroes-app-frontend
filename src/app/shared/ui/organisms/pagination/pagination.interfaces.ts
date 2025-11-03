export interface Pagination {
	page: number;
	limit: number;
}

export interface PaginationProps {
	currentPage: number;
	totalPages: number;
	onClick: (number: number) => void;
}
