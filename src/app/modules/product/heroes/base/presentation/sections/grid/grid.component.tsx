//* Styles
import style from './grid.module.css';

//* Interfaces
import type { HeroesGridProps } from './grid.interfaces';

//* Components
import { HeroGridCard } from '../../components/grid-card/grid-card.component';

export const HeroesGrid = ({ heroes }: HeroesGridProps) => {
	//#region --------------------------------- Return ---------------------------------

	return (
		<article className={style.mainContainer}>
			{heroes.map((hero) => (
				<HeroGridCard
					key={hero.id}
					hero={hero}
				/>
			))}
		</article>
	);

	//#endregion
};
