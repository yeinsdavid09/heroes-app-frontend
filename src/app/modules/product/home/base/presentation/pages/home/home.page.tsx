import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';

//* Styles
import style from './home.module.css';

//* Services
import { findAllHeroesUseCase } from '@heroes/base/application/use-cases/find-all/find-all.use-case';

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

	const [activeTab, setActiveTab] = useState<'all' | 'favorites' | 'heroes' | 'villains'>('all');

	const { data } = useQuery({
		queryKey: ['findAllHeroesUseCase'],
		queryFn: () => findAllHeroesUseCase(),
		staleTime: 1000 * 60 * 1,
	});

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
				value={activeTab}
				className={style.__tabs}>
				<TabsList className={style.__list}>
					<TabsTrigger
						value="all"
						onClick={() => setActiveTab('all')}>
						All Characters (16)
					</TabsTrigger>
					<TabsTrigger
						className={style.__withIcon}
						value="favorites"
						onClick={() => setActiveTab('favorites')}>
						<Heart className="h-4 w-4" />
						Favorites (3)
					</TabsTrigger>
					<TabsTrigger
						value="heroes"
						onClick={() => setActiveTab('heroes')}>
						Heroes (12)
					</TabsTrigger>
					<TabsTrigger
						value="villains"
						onClick={() => setActiveTab('villains')}>
						Villains (2)
					</TabsTrigger>
				</TabsList>
				<TabsContent value="all">
					<h2>All Heroes</h2>
					{data?.heroes && <HeroesGrid heroes={data.heroes} />}
				</TabsContent>
				<TabsContent value="favorites">
					<h2>Favorites</h2>
				</TabsContent>
				<TabsContent value="heroes">
					<h2>Heroes</h2>
				</TabsContent>
				<TabsContent value="villains">
					<h2>Villains</h2>
				</TabsContent>
			</Tabs>
			<Pagination totalPages={5} />
		</div>
	);

	//#endregion
}
