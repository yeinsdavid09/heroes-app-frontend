//* Styles
import style from './statistics.module.css';

//* Services
import { useFindSummaryHeroesUseCase } from '../../hooks/http/http-petitions.hooks';

//* Components
import { Badge } from '@/components/ui/badge';
import { StatisticsCard } from '../../components/statistics-card/statistics-card.component';

//* Icons
import { Heart, Trophy, Users, Zap } from 'lucide-react';

export const Statistics = () => {
	//#region --------------------------------- Methods ---------------------------------

	const { data: summaryData } = useFindSummaryHeroesUseCase();

	//#endregion

	//#region --------------------------------- Return ---------------------------------

	return (
		<article className={style.mainContainer}>
			<StatisticsCard
				title="Total Characters"
				icon={<Users className="h-4 w-4 text-muted-foreground" />}>
				<div className={style.__number}>{summaryData?.totalHeroes}</div>
				<div className={style.__badges}>
					<Badge
						variant="secondary"
						className={style.__badgeXs}>
						{summaryData?.heroCount} Heroes
					</Badge>
					<Badge
						variant="destructive"
						className={style.__badgeXs}>
						{summaryData?.villainCount} Villains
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
				<div className={style.__labelLg}>{summaryData?.strongestHero.alias}</div>
				<p className={style.__mutedXs}>Strength: {summaryData?.strongestHero.strength}/100</p>
			</StatisticsCard>
			<StatisticsCard
				title="Smartest"
				icon={<Trophy className="h-4 w-4 text-muted-foreground" />}>
				<div className={style.__labelLg}>{summaryData?.smartestHero.alias}</div>
				<p className={style.__mutedXs}>Intelligence: {summaryData?.smartestHero.intelligence}/100</p>
			</StatisticsCard>
		</article>
	);

	//#endregion
};
