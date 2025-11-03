//* Styles
import style from './grid-card.module.css';

//* Interfaces
import type { HeroGridCardProps } from './grid-card.interfaces';

//* Components
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

//* Icons
import { Brain, Eye, Gauge, Heart, Shield, Zap } from 'lucide-react';
import { useNavigate } from 'react-router';

export const HeroGridCard = ({ hero }: HeroGridCardProps) => {
	//#region --------------------------------- Variables ---------------------------------

	const navigate = useNavigate();

	//#endregion

	//#region --------------------------------- Return ---------------------------------

	return (
		<Card className={style.mainContainer}>
			<div className={style.__media}>
				<img
					src={`${hero.image}?height=300&width=300`}
					alt="Superman"
					className={style.__img}
					onClick={() => navigate(`/heroes/${hero.slug}`)}
				/>
				<div className={style.__status}>
					<div className={`${style.__statusDot} ${hero.status === 'Active' ? style.__active : style.__inactive}`} />
					<Badge
						variant="secondary"
						className={style.__statusBadge}>
						{hero.status}
					</Badge>
				</div>
				<Badge className={style.__universeBadgeDc}>{hero.universe}</Badge>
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
						<h3 className={style.__cardTitle}>{hero.alias}</h3>
						<p className={style.__cardSubtitle}>{hero.name}</p>
					</div>
					<Badge className={style.__badgeHero}>{hero.category}</Badge>
				</div>
				<Badge
					variant="outline"
					className={style.__badgeTiny}>
					{hero.team}
				</Badge>
			</CardHeader>
			<CardContent className={style.__cardContent}>
				<p className={style.__description}>{hero.description}</p>
				<div className={style.__statsGrid2}>
					<div className={style.__statBlock}>
						<div className={style.__statRow}>
							<Zap className="h-3 w-3 text-orange-500" />
							<span className={style.__statLabel}>Strength</span>
						</div>
						<Progress
							value={hero.strength}
							className={style.__progressThin}
							progressBarColor="bg-orange-500"
						/>
					</div>
					<div className={style.__statBlock}>
						<div className={style.__statRow}>
							<Brain className="h-3 w-3 text-blue-500" />
							<span className={style.__statLabel}>Intelligence</span>
						</div>
						<Progress
							value={hero.intelligence}
							className={style.__progressThin}
							progressBarColor="bg-blue-500"
						/>
					</div>
					<div className={style.__statBlock}>
						<div className={style.__statRow}>
							<Gauge className="h-3 w-3 text-green-500" />
							<span className={style.__statLabel}>Speed</span>
						</div>
						<Progress
							value={hero.speed}
							className={style.__progressThin}
							progressBarColor="bg-green-500"
						/>
					</div>
					<div className={style.__statBlock}>
						<div className={style.__statRow}>
							<Shield className="h-3 w-3 text-purple-500" />
							<span className={style.__statLabel}>Durability</span>
						</div>
						<Progress
							value={hero.durability}
							className={style.__progressThin}
							progressBarColor="bg-purple-500"
						/>
					</div>
				</div>

				<div className={style.__powers}>
					<h4 className={style.__powersTitle}>Powers:</h4>
					<div className={style.__chips}>
						{hero.powers.slice(0.3).map((power) => (
							<Badge
								key={power}
								variant="outline"
								className={style.__chip}>
								{power}
							</Badge>
						))}
						{hero.powers.length > 3 && (
							<Badge
								variant="outline"
								className={style.__chip}>
								+ {hero.powers.length - 3} more
							</Badge>
						)}
					</div>
				</div>

				<div className={style.__metaSmall}>First appeared: {hero.firstAppearance}</div>
			</CardContent>
		</Card>
	);

	//#endregion
};
