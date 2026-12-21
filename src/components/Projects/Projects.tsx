import React from 'react';
import { Typography, Zoom } from '@mui/material';
import TabTitle from '../TabTitle';
import { ProjectItem } from './ProjectItem';
import { useStyles } from '../../theme';
import projects from '../../db/projects.json';

export const Projects: React.FC = (): JSX.Element => {
	const classes: any = useStyles();
	const title: string = 'Projects';
	const transitionDelay: number = 50;

	return (
		<>
			<TabTitle title={title} />
			<div className={classes.page}>
				<Typography className={classes.pageTitle} variant='h4' component='h1'>
					{title}
				</Typography>
				<Typography className={`${classes.bodyText} ${classes.pageIntro}`}>
					A few things I&apos;ve built and set up.
				</Typography>
				<div className={classes.cardGrid}>
					{projects.map((project: any, pIndex: number) => (
						<Zoom key={pIndex} in={true} style={{ transitionDelay: `${transitionDelay * pIndex}ms` }}>
							<article className={classes.card}>
								<ProjectItem projectItem={project} />
							</article>
						</Zoom>
					))}
				</div>
			</div>
		</>
	);
};
