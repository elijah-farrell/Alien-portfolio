import React from 'react';
import { useLocation } from 'react-router-dom';
import { Typography } from '@mui/material';
import { useStyles } from '../../theme';
import routes from '../Navbar/routes.json';

interface Props {
	title: string,
	intro?: string
}

/** Page heading with a small "02 / projects" chip taken from the page's place in the navbar */
export const PageHeader: React.FC<Props> = ({ title, intro }: Props): JSX.Element => {
	const classes: any = useStyles();
	const { pathname } = useLocation();
	const index: number = routes.findIndex((route: any) => route.to === pathname);

	return (
		<header className={classes.pageHeader}>
			{index > 0 && (
				<span className={classes.pageChip}>
					<b>{String(index).padStart(2, '0')}</b> / {routes[index].name}
				</span>
			)}
			<Typography className={classes.pageTitle} variant='h4' component='h1'>
				{title}
			</Typography>
			{intro && (
				<Typography className={`${classes.bodyText} ${classes.pageIntro}`}>
					{intro}
				</Typography>
			)}
		</header>
	);
};
