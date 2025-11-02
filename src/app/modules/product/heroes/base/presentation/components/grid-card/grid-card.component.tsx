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

export const HeroGridCard = ({}: HeroGridCardProps) => {
	//#region --------------------------------- Return ---------------------------------

	return (
		<Card className={style.mainContainer}>
			<div className={style.__media}>
				<img
					src="/placeholder.svg?height=300&width=300"
					alt="Superman"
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
						<h3 className={style.__cardTitle}>Superman</h3>
						<p className={style.__cardSubtitle}>Clark Kent</p>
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
				<p className={style.__desc}>The Last Son of Krypton, protector of Earth and symbol of hope for all humanity.</p>
				<div className={style.__statsGrid2}>
					<div className={style.__statBlock}>
						<div className={style.__statRow}>
							<Zap className="h-3 w-3 text-orange-500" />
							<span className={style.__statLabel}>Strength</span>
						</div>
						<Progress
							value={100}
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
							value={80}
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
							value={90}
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
							value={100}
							className={style.__progressThin}
							progressBarColor="bg-purple-500"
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

				<div className={style.__metaSmall}>First appeared: 1938</div>
			</CardContent>
		</Card>
	);

	//#endregion
};
