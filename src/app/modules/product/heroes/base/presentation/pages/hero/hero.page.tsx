import { Navigate, useParams } from 'react-router';

//* Styles
import style from './hero.module.css';

//* Services
import { useFindOneHeroUseCase } from '../../hooks/http/http-petitions.hooks';

//* Components
import { Profile } from '../../components/profile/profile.component';

export default function HeroPage() {
	//#region --------------------------------- Methods ---------------------------------

	const { slug } = useParams();
	const { data: heroData, isError } = useFindOneHeroUseCase(slug ?? '');

	//#endregion

	//#region --------------------------------- Return ---------------------------------

	return (
		<div className={style.mainContainer}>
			{isError && <Navigate to="/home" />}
			{heroData && <Profile hero={heroData} />}
		</div>
	);

	//#endregion
}
