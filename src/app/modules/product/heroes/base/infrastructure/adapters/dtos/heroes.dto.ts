//#region --------------------------------- Methods ---------------------------------

export interface HeroRes {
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

export interface FindAllHeroesRes {
	total: number;
	pages: number;
	heroes: HeroRes[];
}

export interface FindSummaryHeroesRes {
	totalHeroes: number;
	strongestHero: HeroRes;
	smartestHero: HeroRes;
	heroCount: number;
	villainCount: number;
}

//#endregion
