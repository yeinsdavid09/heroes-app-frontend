//* Styles
import style from './search-controls.module.css';

//* Interfaces
import type { SearchControlsProps } from './search-controls.interfaces';

//* Components
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

//* Icons
import { Filter, Grid, Plus, Search, SortAsc } from 'lucide-react';

export const SearchControls = ({}: SearchControlsProps) => {
	//#region --------------------------------- Return ---------------------------------

	return (
		<article className={style.mainContainer}>
			<div className={style.__controls}>
				<div className={style.__searchWrapper}>
					<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
					<Input
						placeholder="Search heroes, villains, powers, teams..."
						className={style.__searchInput}
					/>
				</div>

				<div className={style.__actions}>
					<Button
						variant="outline"
						className={style.__btnOutlineLg}>
						<Filter className="h-4 w-4 mr-2" />
						Filters
					</Button>
					<Button
						variant="outline"
						className={style.__btnOutlineLg}>
						<SortAsc className="h-4 w-4 mr-2" />
						Sort by Name
					</Button>
					<Button
						variant="outline"
						className={style.__btnSquareLg}>
						<Grid className="h-4 w-4" />
					</Button>
					<Button className={style.__btnPrimaryLg}>
						<Plus className="h-4 w-4 mr-2" />
						Add Character
					</Button>
				</div>
			</div>

			<div className={style.__advanced}>
				<div className={style.__advancedHeader}>
					<h3 className={style.__advancedTitle}>Advanced Filters</h3>
					<Button variant="ghost">Clear All</Button>
				</div>

				<div className={style.__advancedGrid}>
					<div className={style.__field}>
						<label className={style.__fieldLabel}>Team</label>
						<div className={style.__fieldPseudoSelect}>All teams</div>
					</div>
					<div className={style.__field}>
						<label className={style.__fieldLabel}>Category</label>
						<div className={style.__fieldPseudoSelect}>All categories</div>
					</div>
					<div className={style.__field}>
						<label className={style.__fieldLabel}>Universe</label>
						<div className={style.__fieldPseudoSelect}>All universes</div>
					</div>
					<div className={style.__field}>
						<label className={style.__fieldLabel}>Status</label>
						<div className={style.__fieldPseudoSelect}>All statuses</div>
					</div>
				</div>

				<div className={style.__slider}>
					<label className={style.__sliderLabel}>Minimum Strength: 0/10</label>
					<div className={style.__sliderTrackWrap}>
						<div className={style.__sliderTrack}>
							<div className={style.__sliderFill} />
						</div>
						<div className={style.__sliderThumb} />
					</div>
				</div>
			</div>
		</article>
	);

	//#endregion
};
