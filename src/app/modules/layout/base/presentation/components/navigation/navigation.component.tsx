import { Link, useLocation } from 'react-router';

//* Styles
import style from './navigation.module.css';

//* Components
import { NavigationMenu, NavigationMenuItem, NavigationMenuList } from '@/components/ui/navigation-menu';

export const Navigation = () => {
	//#region --------------------------------- Variables ---------------------------------

	const { pathname } = useLocation();

	//#endregion

	//#region --------------------------------- Methods ---------------------------------

	const isActive = (path: string) => path === pathname;

	//#endregion

	//#region --------------------------------- Return ---------------------------------

	return (
		<NavigationMenu className={style.mainContainer}>
			<NavigationMenuList>
				<NavigationMenuItem className={`${style.__item} ${isActive('/home') && style.__active}`}>
					<Link to="/home">Home</Link>
				</NavigationMenuItem>
				<NavigationMenuItem className={`${style.__item} ${isActive('/search') && style.__active}`}>
					<Link to="/search">Search</Link>
				</NavigationMenuItem>
			</NavigationMenuList>
		</NavigationMenu>
	);

	//#endregion
};
