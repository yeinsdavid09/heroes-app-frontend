//* Styles
import style from './profile.module.css';

//* Interfaces
import type { ProfileProps } from './profile.interfaces';

//* Components
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

//* Utils
import { getCategoryColor, getStatusColor } from '../../utils/functions/functions';

//* Icons
import { Award, Brain, Gauge, Shield, Star, Users, Zap } from 'lucide-react';

export const Profile = ({ hero }: ProfileProps) => {
	//#region --------------------------------- Variables ---------------------------------

	const totalPower = hero.strength + hero.intelligence + hero.speed + hero.durability;
	const averagePower = Math.round(totalPower / 4);

	//#endregion

	//#region --------------------------------- Return ---------------------------------

	return (
		<div className={style.mainContainer}>
			<div className={style.__banner}>
				<div className={style.__bannerInner}>
					<div className={style.__bannerGrid}>
						<div className={style.__avatarWrap}>
							<img
								src={hero.image}
								alt={hero.alias}
								className={style.__avatar}
								width={200}
								height={200}
							/>
							<div className={style.__featured}>
								<div className={style.__featuredIcon}>
									<Star className="w-6 h-6" />
								</div>
							</div>
						</div>

						<div className={style.__heroText}>
							<div className={style.__badges}>
								<Badge className={`${getCategoryColor(hero.category)} text-white`}>{hero.category}</Badge>
								<Badge className={`${getStatusColor(hero.status)} text-white`}>{hero.status}</Badge>
								<Badge
									variant="secondary"
									className="bg-white/20 text-white border-white/30">
									{hero.universe}
								</Badge>
							</div>

							<h1 className={style.__alias}>{hero.alias}</h1>
							<p className={style.__name}>{hero.name}</p>
							<p className={style.__description}>{hero.description}</p>
						</div>

						<div className={style.__powerBox}>
							<div className={style.__powerPanel}>
								<div className={style.__average}>{averagePower}%</div>
								<div className={style.__averageLabel}>Nivel de Poder</div>
								<div className={style.__stars}>
									{[...Array(5)].map((_, i) => (
										<Star
											key={i}
											className={`w-4 h-4 ${
												i < Math.floor(averagePower / 20) ? 'text-yellow-400 fill-current' : 'text-gray-400'
											}`}
										/>
									))}
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			<div className={style.__content}>
				<Tabs
					defaultValue="stats"
					className={style.__tabs}>
					<TabsList className={style.__list}>
						<TabsTrigger
							value="stats"
							className={style.__withIcon}>
							<Gauge className="w-4 h-4" />
							Estadísticas
						</TabsTrigger>
						<TabsTrigger
							value="powers"
							className={style.__withIcon}>
							<Zap className="w-4 h-4" />
							Poderes
						</TabsTrigger>
						<TabsTrigger
							value="team"
							className={style.__withIcon}>
							<Users className="w-4 h-4" />
							Equipo
						</TabsTrigger>
						<TabsTrigger
							value="info"
							className={style.__withIcon}>
							<Award className="w-4 h-4" />
							Información
						</TabsTrigger>
					</TabsList>

					<TabsContent
						value="stats"
						className={style.__stats}>
						<div className={style.__statsGrid}>
							<Card className={style.__card}>
								<CardContent className={style.__contentCard}>
									<div className={style.__iconWrapRed}>
										<Zap className="w-8 h-8 mx-auto text-red-600" />
									</div>
									<h3 className={style.__title}>Fuerza</h3>
									<div className={style.__valueRed}>{hero.strength}</div>
									<Progress
										value={hero.strength}
										className={style.__progressSm}
									/>
								</CardContent>
							</Card>

							<Card className={style.__card}>
								<CardContent className={style.__contentCard}>
									<div className={style.__iconWrapPurple}>
										<Brain className="w-8 h-8 mx-auto text-purple-600" />
									</div>
									<h3 className={style.__title}>Inteligencia</h3>
									<div className={style.__valuePurple}>{hero.intelligence}</div>
									<Progress
										value={hero.intelligence}
										className={style.__progressSm}
									/>
								</CardContent>
							</Card>

							<Card className={style.__card}>
								<CardContent className={style.__contentCard}>
									<div className={style.__iconWrapYellow}>
										<Gauge className="w-8 h-8 mx-auto text-yellow-600" />
									</div>
									<h3 className={style.__title}>Velocidad</h3>
									<div className={style.__valueYellow}>{hero.speed}</div>
									<Progress
										value={hero.speed}
										className={style.__progressSm}
									/>
								</CardContent>
							</Card>

							<Card className={style.__card}>
								<CardContent className={style.__contentCard}>
									<div className={style.__iconWrapGreen}>
										<Shield className="w-8 h-8 mx-auto text-green-600" />
									</div>
									<h3 className={style.__title}>Resistencia</h3>
									<div className={style.__valueGreen}>{hero.durability}</div>
									<Progress
										value={hero.durability}
										className={style.__progressSm}
									/>
								</CardContent>
							</Card>
						</div>
					</TabsContent>

					<TabsContent
						value="powers"
						className={style.__powers}>
						<Card>
							<CardHeader>
								<CardTitle className="flex items-center gap-2">
									<Zap className="w-6 h-6 text-yellow-500" />
									Superpoderes
								</CardTitle>
							</CardHeader>
							<CardContent>
								<div className={style.__powersGrid}>
									{hero.powers.map((power, index) => (
										<div
											key={index}
											className={style.__powerItem}>
											<div className={style.__powerRow}>
												<div className={style.__powerIcon}>
													<Zap className="w-4 h-4 text-white" />
												</div>
												<span className={style.__powerText}>{power}</span>
											</div>
										</div>
									))}
								</div>
							</CardContent>
						</Card>
					</TabsContent>

					<TabsContent
						value="team"
						className={style.__team}>
						<Card>
							<CardHeader>
								<CardTitle className="flex items-center gap-2">
									<Users className="w-6 h-6 text-green-500" />
									Afiliación de Equipo
								</CardTitle>
							</CardHeader>
							<CardContent>
								<div>
									<div className={style.__teamAvatar}>
										<Users className="w-12 h-12 text-green-600" />
									</div>
									<h3 className={style.__teamTitle}>{hero.team}</h3>
									<p className={style.__teamSubtitle}>Miembro activo del equipo de superhéroes más poderoso</p>
								</div>
							</CardContent>
						</Card>
					</TabsContent>

					<TabsContent
						value="info"
						className={style.__infoGrid}>
						<Card>
							<CardHeader>
								<CardTitle>Detalles Personales</CardTitle>
							</CardHeader>
							<CardContent className={style.__infoContent}>
								<div className={style.__row}>
									<span className={style.__labelLight}>Nombre Real:</span>
									<span className={style.__value}>{hero.name}</span>
								</div>
								<div className={style.__row}>
									<span className={style.__labelLight}>Alias:</span>
									<span className={style.__value}>{hero.alias}</span>
								</div>
								<div className={style.__row}>
									<span className={style.__labelLight}>Categoría:</span>
									<Badge className={`${getCategoryColor(hero.category)} text-white`}>{hero.category}</Badge>
								</div>
								<div className={style.__rowLast}>
									<span className={style.__labelLight}>Estado:</span>
									<Badge className={`${getStatusColor(hero.status)} text-white`}>{hero.status}</Badge>
								</div>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<CardTitle>Información del Universo</CardTitle>
							</CardHeader>
							<CardContent className={style.__infoContent}>
								<div className={style.__row}>
									<span className={style.__labelLight}>Universo:</span>
									<span className={style.__value}>{hero.universe}</span>
								</div>
								<div className={style.__row}>
									<span className={style.__labelLight}>Primera Aparición:</span>
									<span className={style.__value}>{hero.firstAppearance}</span>
								</div>
								<div className={style.__rowLast}>
									<span className={style.__labelLight}>Años Activo:</span>
									<span className={style.__value}>
										{new Date().getFullYear() - Number.parseInt(hero.firstAppearance)} años
									</span>
								</div>
							</CardContent>
						</Card>
					</TabsContent>
				</Tabs>
			</div>
		</div>
	);

	//#endregion
};
