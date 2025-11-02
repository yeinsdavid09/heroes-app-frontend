//* Styles
import style from './search.module.css';

//* Components
import { Jumbotron } from '@shared/ui/molecules/jumbotron/jumbotron.component';
import { Breadcrumb } from '@shared/ui/molecules/breadcrumb/breadcrumb.component';
import { Statistics } from '@heroes/base/presentation/sections/statistics/statistics.component';
import { SearchControls } from '../../sections/search-controls/search-controls.component';

export default function SearchPage() {
	//#region --------------------------------- Return ---------------------------------

	return (
		<div className={style.mainContainer}>
			<Jumbotron
				title="Search In The Superhero Universe"
				subtitle="Discover, explore, and manage your favorite superheroes and villains"
			/>
			<Breadcrumb paths={[{ label: 'Search', to: '/search' }]} />
			<Statistics />
			<SearchControls />
		</div>
	);

	//#endregion
}
