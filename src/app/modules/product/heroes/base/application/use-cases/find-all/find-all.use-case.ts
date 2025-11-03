import { AppHttpApi } from '@/app/App.http';

//* Interfaces
import type { FindAllHeroes, GetAllHeroes } from '../../../domain/interfaces/heroes.interfaces';

//* Dtos
import type { FindAllHeroesRes } from '../../../infrastructure/adapters/dtos/heroes.dto';

//* Mappers
import { HeroesModelMappers } from '../../../infrastructure/adapters/mappers/model.mappers';

export const findAllHeroesUseCase = async (params: GetAllHeroes): Promise<FindAllHeroes> => {
	if (isNaN(params?.page)) params.page = 1;
	if (isNaN(params?.limit)) params.limit = 6;

	const { data } = await AppHttpApi.get<FindAllHeroesRes>('/heroes', {
		params: { limit: params.limit, offset: (params.page - 1) * params.limit, category: params.category },
	});

	return HeroesModelMappers.toFindAll(data);
};
