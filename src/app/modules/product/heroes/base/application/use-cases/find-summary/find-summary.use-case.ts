import { AppHttpApi } from '@/app/App.http';

//* Interfaces
import type { FindSummaryHeroes } from '../../../domain/interfaces/heroes.interfaces';

//* Dtos
import type { FindSummaryHeroesRes } from '../../../infrastructure/adapters/dtos/heroes.dto';

//* Mappers
import { HeroesModelMappers } from '../../../infrastructure/adapters/mappers/model.mappers';

export const findSummaryHeroesUseCase = async (): Promise<FindSummaryHeroes> => {
	const { data } = await AppHttpApi.get<FindSummaryHeroesRes>('/heroes/summary');

	return HeroesModelMappers.toFindSummary(data);
};
