import React from 'react';
import { Typography, Zoom } from '@mui/material';
import { SkillItem } from './SkillItem';
import { useStyles } from '../../theme';
import skills from '../../db/skills.json';

/** Skills section shown on the About page */
export const Skills: React.FC = (): JSX.Element => {
	const classes: any = useStyles();
	const transitionDelay: number = 50;

	return (
		<section>
			<Typography className={classes.sectionTitle} component='h2'>
				Skills
			</Typography>
			<div className={classes.cardGrid}>
				{skills.map((skillItem: any, sIndex: number) => (
					<Zoom key={sIndex} in={true} style={{ transitionDelay: `${transitionDelay * sIndex}ms` }}>
						<div className={classes.card}>
							<SkillItem skillItem={skillItem} />
						</div>
					</Zoom>
				))}
			</div>
		</section>
	);
};
