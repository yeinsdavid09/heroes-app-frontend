//* Styles
import style from './pagination.module.css';

//* Interfaces
import type { PaginationProps } from './pagination.interfaces';

//* Components
import { Button } from '@/components/ui/button';

//* Icons
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const Pagination = ({ totalPages }: PaginationProps) => {
	//#region --------------------------------- Variables ---------------------------------

	const currentPage: number = 2;

	//#endregion

	//#region --------------------------------- Return ---------------------------------

	return (
		<div className={style.mainContainer}>
			<Button
				variant="outline"
				size="sm"
				disabled
				className={style.__pageBtn}>
				<ChevronLeft className="h-4 w-4" />
				Previous
			</Button>
			{Array.from({ length: totalPages }).map((_, index) => (
				<Button
					key={index}
					variant={currentPage === index + 1 ? 'default' : 'outline'}
					size="sm"
					className={style.__pageBtn}>
					{index + 1}
				</Button>
			))}
			<Button
				variant="outline"
				size="sm"
				className={style.__pageBtn}>
				Next
				<ChevronRight className="h-4 w-4" />
			</Button>
		</div>
	);

	//#endregion
};
