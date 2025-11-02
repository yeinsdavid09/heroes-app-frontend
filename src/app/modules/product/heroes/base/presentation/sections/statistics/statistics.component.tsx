//* Styles
import style from './statistics.module.css';

//* Interfaces
import type { StatisticsProps } from './statistics.interfaces';

//* Components;
import { Badge } from '@/components/ui/badge';

//* Icons
import { Heart, Trophy, Users, Zap } from 'lucide-react';
import { StatisticsCard } from '../../components/statistics-card/statistics-card.component';

export const Statistics = ({}: StatisticsProps) => {
	//#region --------------------------------- Return ---------------------------------

	return (
		<article className={style.mainContainer}>
			<StatisticsCard
				title="Total Characters"
				icon={<Users className="h-4 w-4 text-muted-foreground" />}>
				<div className={style.__number}>16</div>
				<div className={style.__badges}>
					<Badge
						variant="secondary"
						className={style.__badgeXs}>
						12 Heroes
					</Badge>
					<Badge
						variant="destructive"
						className={style.__badgeXs}>
						2 Villains
					</Badge>
				</div>
			</StatisticsCard>
			<StatisticsCard
				title="Favorites"
				icon={<Heart className="h-4 w-4 text-muted-foreground" />}>
				<div className={style.__favNumber}>3</div>
				<p className={style.__mutedXs}>18.8% of total</p>
			</StatisticsCard>
			<StatisticsCard
				title="Strongest"
				icon={<Zap className="h-4 w-4 text-muted-foreground" />}>
				<div className={style.__labelLg}>Superman</div>
				<p className={style.__mutedXs}>Strength: 10/10</p>
			</StatisticsCard>
			<StatisticsCard
				title="Smartest"
				icon={<Trophy className="h-4 w-4 text-muted-foreground" />}>
				<div className={style.__labelLg}>Batman</div>
				<p className={style.__mutedXs}>Intelligence: 10/10</p>
			</StatisticsCard>
		</article>
	);

	//#endregion
};
