//* Interfaces
import type { Pagination } from '@shared/ui/organisms/pagination/pagination.interfaces';

//#region --------------------------------- Models ---------------------------------

export interface Hero {
	id: string;
	name: string;
	slug: string;
	alias: string;
	powers: string[];
	description: string;
	strength: number;
	intelligence: number;
	speed: number;
	durability: number;
	team: string;
	image: string;
	firstAppearance: string;
	status: string;
	category: string;
	universe: string;
}

export interface GetAllHeroes extends Pagination {
	category?: string;
}

export interface FindAllHeroes {
	total: number;
	pages: number;
	heroes: Hero[];
}

export interface FindSummaryHeroes {
	totalHeroes: number;
	strongestHero: Hero;
	smartestHero: Hero;
	heroCount: number;
	villainCount: number;
}

//#endregion
