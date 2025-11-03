import { useQuery } from '@tanstack/react-query';

//* Interfaces
import type { GetAllHeroes } from '../../../domain/interfaces/heroes.interfaces';

//* Services
import { findAllHeroesUseCase } from '../../../application/use-cases/find-all/find-all.use-case';
import { findSummaryHeroesUseCase } from '../../../application/use-cases/find-summary/find-summary.use-case';

export const useFindAllHeroesUseCase = (params: GetAllHeroes) => {
	return useQuery({
		queryKey: ['findAllHeroesUseCase', { category: params.category, page: +params.page, limit: +params.limit }],
		queryFn: () => findAllHeroesUseCase({ category: params.category, page: +params.page, limit: +params.limit }),
		staleTime: 1000 * 60 * 1,
	});
};

export const useFindSummaryHeroesUseCase = () => {
	return useQuery({
		queryKey: ['findSummaryHeroesUseCase'],
		queryFn: () => findSummaryHeroesUseCase(),
		staleTime: 1000 * 60 * 1,
	});
};
