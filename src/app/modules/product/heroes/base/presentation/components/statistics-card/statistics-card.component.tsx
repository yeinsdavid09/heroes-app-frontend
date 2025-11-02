//* Styles
import style from './statistics-card.module.css';

//* Interfaces
import type { StatisticsCardProps } from './statistics-card.interfaces';

//* Components
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const StatisticsCard = ({ title, icon, children }: StatisticsCardProps) => {
	//#region --------------------------------- Return ---------------------------------

	return (
		<Card>
			<CardHeader className={style.mainContainer}>
				<CardTitle className={style.__title}>{title}</CardTitle>
				{icon}
			</CardHeader>
			<CardContent>{children}</CardContent>
		</Card>
	);

	//#endregion
};
