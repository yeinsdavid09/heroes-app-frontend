//* Styles
import style from './pagination.module.css';

//* Interfaces
import type { PaginationProps } from './pagination.interfaces';

//* Components
import { Button } from '@/components/ui/button';

//* Icons
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const Pagination = ({ currentPage, totalPages, onClick }: PaginationProps) => {
	//#region --------------------------------- Methods ---------------------------------

	const previousClick = () => {
		if (currentPage === 1) return;
		onClick(currentPage - 1);
	};

	const nextClick = () => {
		if (currentPage === totalPages) return;
		onClick(currentPage + 1);
	};

	//#endregion

	//#region --------------------------------- Return ---------------------------------

	return (
		<div className={style.mainContainer}>
			<Button
				variant="outline"
				size="sm"
				disabled={currentPage === 1}
				className={style.__pageBtn}
				onClick={previousClick}>
				<ChevronLeft className="h-4 w-4" />
				Previous
			</Button>
			{Array.from({ length: totalPages }).map((_, index) => (
				<Button
					key={index}
					variant={currentPage === index + 1 ? 'default' : 'outline'}
					size="sm"
					className={style.__pageBtn}
					onClick={() => onClick(index + 1)}>
					{index + 1}
				</Button>
			))}
			<Button
				variant="outline"
				size="sm"
				disabled={currentPage === totalPages}
				className={style.__pageBtn}
				onClick={nextClick}>
				Next
				<ChevronRight className="h-4 w-4" />
			</Button>
		</div>
	);

	//#endregion
};
