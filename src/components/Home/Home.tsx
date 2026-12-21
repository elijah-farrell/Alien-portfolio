import React from 'react';
import { Link } from 'react-router-dom';
import { Zoom } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import TabTitle from '../TabTitle';
import { useTypewriter } from './useTypewriter';
import { useStyles } from '../../theme';
import about from '../../db/about.json';
import services from '../../db/services.json';

const NAME: string = about.name;
/** The terminal line cycles through your services */
const PHRASES: string[] = services.map((service: any) => service.title.toLowerCase());

export const Home: React.FC = (): JSX.Element => {
	const classes: any = useStyles();
	const typed: string | null = useTypewriter(PHRASES);

	return (
		<>
			<TabTitle title={NAME} />
			<div className={classes.homeContainer}>
				<Zoom in={true}>
					<div className='home-glitch-hero'>
						<h1 className='home-glitch'>{NAME}</h1>
						<p className={classes.homeTerminal}>
							<span className='visually-hidden'>{about.tagline}</span>
							<span aria-hidden='true'>
								<span className={classes.homePrompt}>&gt;</span>
								{typed ?? about.tagline.toLowerCase()}
								<span className={classes.cursor} />
							</span>
						</p>
						<Link className={classes.ctaPrimary} to='/services'>
							view services
							<ArrowForwardIcon className={classes.ctaArrow} />
						</Link>
					</div>
				</Zoom>
			</div>
		</>
	);
};
