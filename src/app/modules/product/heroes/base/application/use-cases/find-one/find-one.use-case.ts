import { AppHttpApi } from '@/app/App.http';

//* Interfaces
import type { Hero } from '../../../domain/interfaces/heroes.interfaces';

//* Dtos
import type { HeroRes } from '../../../infrastructure/adapters/dtos/heroes.dto';

//* Mappers
import { HeroesModelMappers } from '../../../infrastructure/adapters/mappers/model.mappers';

export const findOneHeroUseCase = async (slug: string): Promise<Hero> => {
	const { data } = await AppHttpApi.get<HeroRes>(`/heroes/${slug}`);

	return HeroesModelMappers.toModel(data);
};
