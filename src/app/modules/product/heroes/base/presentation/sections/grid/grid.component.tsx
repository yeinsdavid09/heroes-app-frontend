//* Styles
import style from './grid.module.css';

//* Interfaces
import type { HeroesGridProps } from './grid.interfaces';
import { HeroGridCard } from '../../components/grid-card/grid-card.component';

export const HeroesGrid = ({}: HeroesGridProps) => {
	//#region --------------------------------- Return ---------------------------------

	return (
		<article className={style.mainContainer}>
			<HeroGridCard />

			{/* Hero Card 2 - Batman */}
			{/* <Card className={style.__characterCard}>
				<div className={style.__media}>
					<img
						src="/placeholder.svg?height=300&width=300"
						alt="Batman"
						className={style.__img}
					/>
					<div className={style.__status}>
						<div className={style.__statusDot} />
						<Badge
							variant="secondary"
							className={style.__statusBadge}>
							Active
						</Badge>
					</div>
					<Badge className={style.__universeBadgeDc}>DC</Badge>
					<Button
						size="sm"
						variant="ghost"
						className={style.__favBtn}>
						<Heart className="h-4 w-4 text-gray-600" />
					</Button>
					<Button
						size="sm"
						variant="ghost"
						className={style.__viewBtn}>
						<Eye className="h-4 w-4 text-gray-600" />
					</Button>
				</div>
				<CardHeader className={style.__cardHeader}>
					<div className={style.__titleRow}>
						<div className={style.__titleCol}>
							<h3 className={style.__cardTitle}>Batman</h3>
							<p className={style.__cardSubtitle}>Bruce Wayne</p>
						</div>
						<Badge className={style.__badgeHero}>Hero</Badge>
					</div>
					<Badge
						variant="outline"
						className={style.__badgeTiny}>
						Justice League
					</Badge>
				</CardHeader>
				<CardContent className={style.__cardContent}>
					<p className={style.__desc}>
						The Dark Knight of Gotham City, using fear as a weapon against crime and corruption.
					</p>
					<div className={style.__statsGrid2}>
						<div className={style.__statBlock}>
							<div className={style.__statRow}>
								<Zap className="h-3 w-3 text-orange-500" />
								<span className={style.__statLabel}>Strength</span>
							</div>
							<Progress
								value={60}
								className={style.__progressThin}
							/>
						</div>
						<div className={style.__statBlock}>
							<div className={style.__statRow}>
								<Brain className="h-3 w-3 text-blue-500" />
								<span className={style.__statLabel}>Intelligence</span>
							</div>
							<Progress
								value={100}
								className={style.__progressThin}
							/>
						</div>
						<div className={style.__statBlock}>
							<div className={style.__statRow}>
								<Gauge className="h-3 w-3 text-green-500" />
								<span className={style.__statLabel}>Speed</span>
							</div>
							<Progress
								value={60}
								className={style.__progressThin}
							/>
						</div>
						<div className={style.__statBlock}>
							<div className={style.__statRow}>
								<Shield className="h-3 w-3 text-purple-500" />
								<span className={style.__statLabel}>Durability</span>
							</div>
							<Progress
								value={70}
								className={style.__progressThin}
							/>
						</div>
					</div>
					<div className={style.__powers}>
						<h4 className={style.__powersTitle}>Powers:</h4>
						<div className={style.__chips}>
							<Badge
								variant="outline"
								className={style.__chip}>
								Martial Arts
							</Badge>
							<Badge
								variant="outline"
								className={style.__chip}>
								Detective Skills
							</Badge>
							<Badge
								variant="outline"
								className={style.__chipMore}>
								+3 more
							</Badge>
						</div>
					</div>
					<div className={style.__metaSmall}>First appeared: 1939</div>
				</CardContent>
			</Card> */}

			{/* Hero Card 3 - Wonder Woman */}
			{/* <Card className={style.__characterCard}>
				<div className={style.__media}>
					<img
						src="/placeholder.svg?height=300&width=300"
						alt="Wonder Woman"
						className={style.__img}
					/>
					<div className={style.__status}>
						<div className={style.__statusDot} />
						<Badge
							variant="secondary"
							className={style.__statusBadge}>
							Active
						</Badge>
					</div>
					<Badge className={style.__universeBadgeDc}>DC</Badge>
					<Button
						size="sm"
						variant="ghost"
						className={style.__favBtn}>
						<Heart className="h-4 w-4 fill-red-500 text-red-500" />
					</Button>
					<Button
						size="sm"
						variant="ghost"
						className={style.__viewBtn}>
						<Eye className="h-4 w-4 text-gray-600" />
					</Button>
				</div>
				<CardHeader className={style.__cardHeader}>
					<div className={style.__titleRow}>
						<div className={style.__titleCol}>
							<h3 className={style.__cardTitle}>Wonder Woman</h3>
							<p className={style.__cardSubtitle}>Diana Prince</p>
						</div>
						<Badge className={style.__badgeHero}>Hero</Badge>
					</div>
					<Badge
						variant="outline"
						className={style.__badgeTiny}>
						Justice League
					</Badge>
				</CardHeader>

				<CardContent className={style.__cardContent}>
					<p className={style.__desc}>Amazonian princess and warrior, champion of truth, justice, and equality.</p>
					<div className={style.__statsGrid2}>
						<div className={style.__statBlock}>
							<div className={style.__statRow}>
								<Zap className="h-3 w-3 text-orange-500" />
								<span className={style.__statLabel}>Strength</span>
							</div>
							<Progress
								value={90}
								className={style.__progressThin}
							/>
						</div>
						<div className={style.__statBlock}>
							<div className={style.__statRow}>
								<Brain className="h-3 w-3 text-blue-500" />
								<span className={style.__statLabel}>Intelligence</span>
							</div>
							<Progress
								value={80}
								className={style.__progressThin}
							/>
						</div>
						<div className={style.__statBlock}>
							<div className={style.__statRow}>
								<Gauge className="h-3 w-3 text-green-500" />
								<span className={style.__statLabel}>Speed</span>
							</div>
							<Progress
								value={80}
								className={style.__progressThin}
							/>
						</div>
						<div className={style.__statBlock}>
							<div className={style.__statRow}>
								<Shield className="h-3 w-3 text-purple-500" />
								<span className={style.__statLabel}>Durability</span>
							</div>
							<Progress
								value={90}
								className={style.__progressThin}
							/>
						</div>
					</div>
					<div className={style.__powers}>
						<h4 className={style.__powersTitle}>Powers:</h4>
						<div className={style.__chips}>
							<Badge
								variant="outline"
								className={style.__chip}>
								Super Strength
							</Badge>
							<Badge
								variant="outline"
								className={style.__chip}>
								Flight
							</Badge>
							<Badge
								variant="outline"
								className={style.__chipMore}>
								+4 more
							</Badge>
						</div>
					</div>
					<div className={style.__metaSmall}>First appeared: 1941</div>
				</CardContent>
			</Card> */}

			{/* Hero Card 4 - Spider-Man */}
			{/* <Card className={style.__characterCard}>
				<div className={style.__media}>
					<img
						src="/placeholder.svg?height=300&width=300"
						alt="Spider-Man"
						className={style.__img}
					/>
					<div className={style.__status}>
						<div className={style.__statusDot} />
						<Badge
							variant="secondary"
							className={style.__statusBadge}>
							Active
						</Badge>
					</div>
					<Badge className={style.__universeBadgeMarvel}>Marvel</Badge>
					<Button
						size="sm"
						variant="ghost"
						className={style.__favBtn}>
						<Heart className="h-4 w-4 text-gray-600" />
					</Button>
					<Button
						size="sm"
						variant="ghost"
						className={style.__viewBtn}>
						<Eye className="h-4 w-4 text-gray-600" />
					</Button>
				</div>
				<CardHeader className={style.__cardHeader}>
					<div className={style.__titleRow}>
						<div className={style.__titleCol}>
							<h3 className={style.__cardTitle}>Spider-Man</h3>
							<p className={style.__cardSubtitle}>Peter Parker</p>
						</div>
						<Badge className={style.__badgeHero}>Hero</Badge>
					</div>
					<Badge
						variant="outline"
						className={style.__badgeTiny}>
						Avengers
					</Badge>
				</CardHeader>
				<CardContent className={style.__cardContent}>
					<p className={style.__desc}>
						Your friendly neighborhood Spider-Man, with great power comes great responsibility.
					</p>
					<div className={style.__statsGrid2}>
						<div className={style.__statBlock}>
							<div className={style.__statRow}>
								<Zap className="h-3 w-3 text-orange-500" />
								<span className={style.__statLabel}>Strength</span>
							</div>
							<Progress
								value={70}
								className={style.__progressThin}
							/>
						</div>
						<div className={style.__statBlock}>
							<div className={style.__statRow}>
								<Brain className="h-3 w-3 text-blue-500" />
								<span className={style.__statLabel}>Intelligence</span>
							</div>
							<Progress
								value={90}
								className={style.__progressThin}
							/>
						</div>
						<div className={style.__statBlock}>
							<div className={style.__statRow}>
								<Gauge className="h-3 w-3 text-green-500" />
								<span className={style.__statLabel}>Speed</span>
							</div>
							<Progress
								value={70}
								className={style.__progressThin}
							/>
						</div>
						<div className={style.__statBlock}>
							<div className={style.__statRow}>
								<Shield className="h-3 w-3 text-purple-500" />
								<span className={style.__statLabel}>Durability</span>
							</div>
							<Progress
								value={70}
								className={style.__progressThin}
							/>
						</div>
					</div>
					<div className={style.__powers}>
						<h4 className={style.__powersTitle}>Powers:</h4>
						<div className={style.__chips}>
							<Badge
								variant="outline"
								className={style.__chip}>
								Wall Crawling
							</Badge>
							<Badge
								variant="outline"
								className={style.__chip}>
								Spider Sense
							</Badge>
							<Badge
								variant="outline"
								className={style.__chipMore}>
								+3 more
							</Badge>
						</div>
					</div>
					<div className={style.__metaSmall}>First appeared: 1962</div>
				</CardContent>
			</Card> */}

			{/* Hero Card 5 - Iron Man */}
			{/* <Card className={style.__characterCard}>
				<div className={style.__media}>
					<img
						src="/placeholder.svg?height=300&width=300"
						alt="Iron Man"
						className={style.__img}
					/>
					<div className={style.__status}>
						<div className={style.__statusDot} />
						<Badge
							variant="secondary"
							className={style.__statusBadge}>
							Active
						</Badge>
					</div>
					<Badge className={style.__universeBadgeMarvel}>Marvel</Badge>
					<Button
						size="sm"
						variant="ghost"
						className={style.__favBtn}>
						<Heart className="h-4 w-4 fill-red-500 text-red-500" />
					</Button>
					<Button
						size="sm"
						variant="ghost"
						className={style.__viewBtn}>
						<Eye className="h-4 w-4 text-gray-600" />
					</Button>
				</div>
				<CardHeader className={style.__cardHeader}>
					<div className={style.__titleRow}>
						<div className={style.__titleCol}>
							<h3 className={style.__cardTitle}>Iron Man</h3>
							<p className={style.__cardSubtitle}>Tony Stark</p>
						</div>
						<Badge className={style.__badgeHero}>Hero</Badge>
					</div>
					<Badge
						variant="outline"
						className={style.__badgeTiny}>
						Avengers
					</Badge>
				</CardHeader>
				<CardContent className={style.__cardContent}>
					<p className={style.__desc}>Billionaire genius inventor who uses his technology to protect the world.</p>
					<div className={style.__statsGrid2}>
						<div className={style.__statBlock}>
							<div className={style.__statRow}>
								<Zap className="h-3 w-3 text-orange-500" />
								<span className={style.__statLabel}>Strength</span>
							</div>
							<Progress
								value={80}
								className={style.__progressThin}
							/>
						</div>
						<div className={style.__statBlock}>
							<div className={style.__statRow}>
								<Brain className="h-3 w-3 text-blue-500" />
								<span className={style.__statLabel}>Intelligence</span>
							</div>
							<Progress
								value={100}
								className={style.__progressThin}
							/>
						</div>
						<div className={style.__statBlock}>
							<div className={style.__statRow}>
								<Gauge className="h-3 w-3 text-green-500" />
								<span className={style.__statLabel}>Speed</span>
							</div>
							<Progress
								value={70}
								className={style.__progressThin}
							/>
						</div>
						<div className={style.__statBlock}>
							<div className={style.__statRow}>
								<Shield className="h-3 w-3 text-purple-500" />
								<span className={style.__statLabel}>Durability</span>
							</div>
							<Progress
								value={80}
								className={style.__progressThin}
							/>
						</div>
					</div>
					<div className={style.__powers}>
						<h4 className={style.__powersTitle}>Powers:</h4>
						<div className={style.__chips}>
							<Badge
								variant="outline"
								className={style.__chip}>
								Powered Armor
							</Badge>
							<Badge
								variant="outline"
								className={style.__chip}>
								Genius Intellect
							</Badge>
							<Badge
								variant="outline"
								className={style.__chipMore}>
								+3 more
							</Badge>
						</div>
					</div>
					<div className={style.__metaSmall}>First appeared: 1963</div>
				</CardContent>
			</Card> */}

			{/* Hero Card 6 - Deadpool */}
			{/* <Card className={style.__characterCard}>
				<div className={style.__media}>
					<img
						src="/placeholder.svg?height=300&width=300"
						alt="Deadpool"
						className={style.__img}
					/>
					<div className={style.__status}>
						<div className={style.__statusDot} />
						<Badge
							variant="secondary"
							className={style.__statusBadge}>
							Active
						</Badge>
					</div>
					<Badge className={style.__universeBadgeMarvel}>Marvel</Badge>
					<Button
						size="sm"
						variant="ghost"
						className={style.__favBtn}>
						<Heart className="h-4 w-4 text-gray-600" />
					</Button>
					<Button
						size="sm"
						variant="ghost"
						className={style.__viewBtn}>
						<Eye className="h-4 w-4 text-gray-600" />
					</Button>
				</div>
				<CardHeader className={style.__cardHeader}>
					<div className={style.__titleRow}>
						<div className={style.__titleCol}>
							<h3 className={style.__cardTitle}>Deadpool</h3>
							<p className={style.__cardSubtitle}>Wade Wilson</p>
						</div>
						<Badge className={style.__badgeAntiHero}>Anti-Hero</Badge>
					</div>
					<Badge
						variant="outline"
						className={style.__badgeTiny}>
						X-Force
					</Badge>
				</CardHeader>
				<CardContent className={style.__cardContent}>
					<p className={style.__desc}>
						The Merc with a Mouth, an unpredictable anti-hero with accelerated healing powers.
					</p>
					<div className={style.__statsGrid2}>
						<div className={style.__statBlock}>
							<div className={style.__statRow}>
								<Zap className="h-3 w-3 text-orange-500" />
								<span className={style.__statLabel}>Strength</span>
							</div>
							<Progress
								value={60}
								className={style.__progressThin}
							/>
						</div>
						<div className={style.__statBlock}>
							<div className={style.__statRow}>
								<Brain className="h-3 w-3 text-blue-500" />
								<span className={style.__statLabel}>Intelligence</span>
							</div>
							<Progress
								value={70}
								className={style.__progressThin}
							/>
						</div>
						<div className={style.__statBlock}>
							<div className={style.__statRow}>
								<Gauge className="h-3 w-3 text-green-500" />
								<span className={style.__statLabel}>Speed</span>
							</div>
							<Progress
								value={70}
								className={style.__progressThin}
							/>
						</div>
						<div className={style.__statBlock}>
							<div className={style.__statRow}>
								<Shield className="h-3 w-3 text-purple-500" />
								<span className={style.__statLabel}>Durability</span>
							</div>
							<Progress
								value={90}
								className={style.__progressThin}
							/>
						</div>
					</div>
					<div className={style.__powers}>
						<h4 className={style.__powersTitle}>Powers:</h4>
						<div className={style.__chips}>
							<Badge
								variant="outline"
								className={style.__chip}>
								Healing Factor
							</Badge>
							<Badge
								variant="outline"
								className={style.__chip}>
								Martial Arts
							</Badge>
							<Badge
								variant="outline"
								className={style.__chipMore}>
								+3 more
							</Badge>
						</div>
					</div>
					<div className={style.__metaSmall}>First appeared: 1991</div>
				</CardContent>
			</Card> */}
		</article>
	);

	//#endregion
};
