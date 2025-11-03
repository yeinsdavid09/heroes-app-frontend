import { AppHttpApi } from '@/app/App.http';

//* Interfaces
import type { FindAllHeroes } from '../../../domain/interfaces/heroes.interfaces';

//* Dtos
import type { FindAllHeroesRes } from '../../../infrastructure/adapters/dtos/heroes.dto';
import { HeroesModelMappers } from '../../../infrastructure/adapters/mappers/model.mappers';

export const findAllHeroesUseCase = async (): Promise<FindAllHeroes> => {
	const { data } = await AppHttpApi.get<FindAllHeroesRes>('/heroes');
	return HeroesModelMappers.toFindAll(data);
};
