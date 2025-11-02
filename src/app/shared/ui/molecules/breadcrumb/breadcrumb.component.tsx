import { Link } from 'react-router';

//* Styles
import style from './breadcrumb.module.css';

//* Interfaces
import type { BreadcrumbProps } from './breadcrumb.interfaces';

//* Components
import {
	Breadcrumb as BreadcrumbUi,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

export const Breadcrumb = ({ paths }: BreadcrumbProps) => {
	//#region --------------------------------- Return ---------------------------------

	return (
		<BreadcrumbUi className={style.mainContainer}>
			<BreadcrumbList>
				<BreadcrumbItem>
					<BreadcrumbLink asChild>
						<Link to="/home">Home</Link>
					</BreadcrumbLink>
				</BreadcrumbItem>
				{paths &&
					paths.map((path, index) => (
						<div
							className={style.__wrapper}
							key={path.to}>
							<BreadcrumbSeparator />
							<BreadcrumbItem>
								<BreadcrumbLink asChild>
									<Link
										className={`${index + 1 === paths.length && style.__last}`}
										to={path.to}>
										{path.label}
									</Link>
								</BreadcrumbLink>
							</BreadcrumbItem>
						</div>
					))}
			</BreadcrumbList>
		</BreadcrumbUi>
	);

	//#endregion
};
