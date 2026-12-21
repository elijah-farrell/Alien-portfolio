import React from 'react';
import { Link } from 'react-router-dom';
import { Typography, Zoom } from '@mui/material';
import TabTitle from '../TabTitle';
import { useStyles } from '../../theme';
import about from '../../db/about.json';

const NAME: string = about.name;

export const Home: React.FC = (): JSX.Element => {
	const classes: any = useStyles();

	return (
		<>
			<TabTitle title={NAME} />
			<div className={classes.homeContainer}>
				<Zoom in={true}>
					<div className='home-glitch-hero'>
						<h1 className='home-glitch'>{NAME}</h1>
						{about.tagline && (
							<Typography className={`${classes.bodyText} ${classes.homeTagline}`}>
								{about.tagline}
							</Typography>
						)}
						<div className={classes.homeActions}>
							<Link className={classes.ctaButton} to='/services'>services</Link>
							<Link className={classes.ctaButton} to='/contact'>get in touch</Link>
						</div>
					</div>
				</Zoom>
			</div>
		</>
	);
};
