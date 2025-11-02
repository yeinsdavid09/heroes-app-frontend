//* Styles
import style from './jumbutron.module.css';

//* Interfaces
import type { JumbotronProps } from './jumbotron.interfaces';

export const Jumbotron = ({ title, subtitle }: JumbotronProps) => {
	//#region --------------------------------- Return ---------------------------------

	return (
		<article className={style.mainContainer}>
			<h1 className={style.__title}>{title}</h1>
			{subtitle && <p className={style.__subtitle}>{subtitle}</p>}
		</article>
	);

	//#endregion
};
