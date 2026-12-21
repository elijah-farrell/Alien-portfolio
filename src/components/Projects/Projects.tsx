import React from 'react';
import { Zoom } from '@mui/material';
import TabTitle from '../TabTitle';
import PageHeader from '../PageHeader';
import { ProjectItem } from './ProjectItem';
import { useStyles } from '../../theme';
import projects from '../../db/projects.json';

export const Projects: React.FC = (): JSX.Element => {
	const classes: any = useStyles();
	const transitionDelay: number = 50;

	return (
		<>
			<TabTitle title='Projects' />
			<div className={classes.page}>
				<PageHeader title='Projects' intro={'A few things I\'ve built and set up.'} />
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
