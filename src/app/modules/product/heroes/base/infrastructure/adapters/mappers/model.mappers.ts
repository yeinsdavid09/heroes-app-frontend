//* Interfaces
import { API_URL } from '@/app/environments/environment';
import type { FindAllHeroes, Hero } from '../../../domain/interfaces/heroes.interfaces';

//* Dtos
import type { FindAllHeroesRes, HeroRes } from '../dtos/heroes.dto';

export class HeroesModelMappers {
	//#region --------------------------------- Methods ---------------------------------

	static toFindAll(data: FindAllHeroesRes): FindAllHeroes {
		return {
			total: data.total,
			pages: data.pages,
			heroes: data.heroes.map((hero) => HeroesModelMappers.toModel(hero)),
		};
	}

	static toModel(data: Hero): HeroRes {
		return {
			id: data.id,
			name: data.name,
			slug: data.slug,
			alias: data.alias,
			powers: data.powers,
			description: data.description,
			strength: data.strength * 10,
			intelligence: data.intelligence * 10,
			speed: data.speed * 10,
			durability: data.durability * 10,
			team: data.team,
			image: `${API_URL}/images/${data.image}`,
			firstAppearance: data.firstAppearance,
			status: data.status,
			category: data.category,
			universe: data.universe,
		};
	}

	//#endregion
}
