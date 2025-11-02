import { Outlet } from 'react-router';

//* Styles
import style from './layout.module.css';

//* Components
import { Navigation } from '../components/navigation/navigation.component';

export const LayoutPage = () => {
	//#region --------------------------------- Return ---------------------------------

	return (
		<div className={style.mainContainer}>
			<div className={style.__wrapper}>
				<header>
					<Navigation />
				</header>
				<Outlet />
			</div>
		</div>
	);

	//#endregion
};
