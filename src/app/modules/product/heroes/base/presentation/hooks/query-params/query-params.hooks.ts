import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router';

export const useQueryParams = () => {
	//#region --------------------------------- Variables ---------------------------------

	const [searchParams, setSearchParams] = useSearchParams();

	const rawTabParam = searchParams.get('tab') ?? 'all';
	const rawPageParam = searchParams.get('page');
	const rawLimitParam = searchParams.get('limit');
	const rawCategoryParam = searchParams.get('category') ?? 'all';

	//#endregion

	//#region --------------------------------- Methods ---------------------------------

	const tab = useMemo(() => {
		const validTabs = ['all', 'favorites', 'heroes', 'villains'];
		return validTabs.includes(rawTabParam) ? rawTabParam : 'all';
	}, [rawTabParam]);

	const page = useMemo(() => Number(rawPageParam ?? 1), [rawPageParam]);

	const limit = useMemo(() => Number(rawLimitParam ?? 6), [rawLimitParam]);

	const category = useMemo(() => {
		const validCategories = ['hero', 'villain'];
		return validCategories.includes(rawCategoryParam) ? rawCategoryParam : 'all';
	}, [rawCategoryParam]);

	const setTabParams = useCallback(
		(tab: string) => {
			const next = new URLSearchParams(searchParams);
			next.set('tab', tab);
			setSearchParams(next);
		},
		[searchParams, setSearchParams]
	);

	const setPageParams = useCallback(
		(page: number) => {
			const next = new URLSearchParams(searchParams);
			next.set('page', page.toString());
			setSearchParams(next);
		},
		[searchParams, setSearchParams]
	);

	const setLimitParams = useCallback(
		(limit: number) => {
			const next = new URLSearchParams(searchParams);
			next.set('limit', limit.toString());
			setSearchParams(next);
		},
		[searchParams, setSearchParams]
	);

	const setCategoryParams = useCallback(
		(category: string) => {
			const next = new URLSearchParams(searchParams);
			next.set('category', category);
			setSearchParams(next);
		},
		[searchParams, setSearchParams]
	);

	const navigateToAll = useCallback(() => {
		const next = new URLSearchParams(searchParams);
		next.set('tab', 'all');
		next.set('page', '1');
		next.set('category', 'all');
		setSearchParams(next);
	}, [searchParams, setSearchParams]);

	const navigateToHeroes = useCallback(() => {
		const next = new URLSearchParams(searchParams);
		next.set('tab', 'heroes');
		next.set('page', '1');
		next.set('category', 'hero');
		setSearchParams(next);
	}, [searchParams, setSearchParams]);

	const navigateToVillains = useCallback(() => {
		const next = new URLSearchParams(searchParams);
		next.set('tab', 'villains');
		next.set('page', '1');
		next.set('category', 'villain');
		setSearchParams(next);
	}, [searchParams, setSearchParams]);

	//#endregion

	//#region --------------------------------- Return ---------------------------------

	return {
		tab,
		page,
		limit,
		category,
		setTabParams,
		setLimitParams,
		setPageParams,
		setCategoryParams,
		navigateToAll,
		navigateToHeroes,
		navigateToVillains,
	};

	//#endregion
};
