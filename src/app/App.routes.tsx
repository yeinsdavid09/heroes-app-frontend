import { lazy } from 'react';
import { createBrowserRouter, Navigate } from 'react-router';

//* Components
import { LayoutPage } from './modules/layout/base/presentation/page/layout.page';

//* Lazy loading
const LazyHomePage = lazy(() => import('@home/base/presentation/pages/home/home.page'));
const LazySearchPage = lazy(() => import('@home/base/presentation/pages/search/search.page'));
const LazyHeroPage = lazy(() => import('@heroes/base/presentation/pages/hero/hero.page'));

export const appRoutes = createBrowserRouter([
	{
		path: '/',
		element: <LayoutPage />,
		children: [
			{
				path: '/',
				element: (
					<Navigate
						to={'home'}
						replace
					/>
				),
			},
			{
				path: 'home',
				element: <LazyHomePage />,
			},
			{
				path: 'heroes/:slug',
				element: <LazyHeroPage />,
			},
			{
				path: 'search',
				element: <LazySearchPage />,
			},
		],
	},
]);
