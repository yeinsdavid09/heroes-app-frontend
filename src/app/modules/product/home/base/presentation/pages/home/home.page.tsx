//* Styles
import style from './home.module.css';

//* Services
import {
	useFindAllHeroesUseCase,
	useFindSummaryHeroesUseCase,
} from '@heroes/base/presentation/hooks/http/http-petitions.hooks';
import { useQueryParams } from '@heroes/base/presentation/hooks/query-params/query-params.hooks';

//* Components
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Jumbotron } from '@shared/ui/molecules/jumbotron/jumbotron.component';
import { Pagination } from '@shared/ui/organisms/pagination/pagination.component';
import { Breadcrumb } from '@shared/ui/molecules/breadcrumb/breadcrumb.component';
import { Statistics } from '@heroes/base/presentation/sections/statistics/statistics.component';
import { HeroesGrid } from '@heroes/base/presentation/sections/grid/grid.component';

//* Icons
import { Heart } from 'lucide-react';

export default function HomePage() {
	//#region --------------------------------- Variables ---------------------------------

	const {
		tab,
		page,
		limit,
		category,
		setTabParams,
		setPageParams,
		navigateToAll,
		navigateToHeroes,
		navigateToVillains,
	} = useQueryParams();

	//#endregion

	//#region --------------------------------- Methods ---------------------------------

	const { data: heroesData } = useFindAllHeroesUseCase({
		page: page,
		limit: limit,
		category: category,
	});
	const { data: summaryData } = useFindSummaryHeroesUseCase();

	//#endregion

	//#region --------------------------------- Return ---------------------------------

	return (
		<div className={style.mainContainer}>
			<Jumbotron
				title="Superhero Universe"
				subtitle="Discover, explore, and manage your favorite superheroes and villains"
			/>
			<Breadcrumb />
			<Statistics />
			<Tabs
				value={tab}
				className={style.__tabs}>
				<TabsList className={style.__list}>
					<TabsTrigger
						value="all"
						onClick={navigateToAll}>
						All Characters ({summaryData?.totalHeroes ?? 0})
					</TabsTrigger>
					<TabsTrigger
						className={style.__withIcon}
						value="favorites"
						onClick={() => setTabParams('favorites')}>
						<Heart className="h-4 w-4" />
						Favorites (3)
					</TabsTrigger>
					<TabsTrigger
						value="heroes"
						onClick={navigateToHeroes}>
						Heroes ({summaryData?.heroCount ?? 0})
					</TabsTrigger>
					<TabsTrigger
						value="villains"
						onClick={navigateToVillains}>
						Villains ({summaryData?.villainCount ?? 0})
					</TabsTrigger>
				</TabsList>
				<TabsContent value="all">{heroesData?.heroes && <HeroesGrid heroes={heroesData.heroes} />}</TabsContent>
				<TabsContent value="favorites"></TabsContent>
				<TabsContent value="heroes">{heroesData?.heroes && <HeroesGrid heroes={heroesData.heroes} />}</TabsContent>
				<TabsContent value="villains">{heroesData?.heroes && <HeroesGrid heroes={heroesData.heroes} />}</TabsContent>
			</Tabs>
			<Pagination
				currentPage={page}
				onClick={(number: number) => setPageParams(number)}
				totalPages={heroesData?.pages ?? 1}
			/>
		</div>
	);

	//#endregion
}
