import React from 'react';
import { Avatar, Zoom } from '@mui/material';
import TabTitle from '../TabTitle';
import Skills from '../Skills';
import { useStyles } from '../../theme';
import avatar from '../../assets/images/alien.png';
import about from '../../db/about.json';

export const About: React.FC = (): JSX.Element => {
	const classes: any = useStyles();
	const title: string = 'About';

	return (
		<>
			<TabTitle title={title} />
			<div className={classes.page}>
				<div className={classes.aboutBox}>
					<Zoom in={true}>
						<Avatar
							className={classes.avatar}
							src={avatar}
							alt={about.name}
						/>
					</Zoom>
					<Zoom in={true}>
						<h1 className='about-name-glitch'>{about.name}</h1>
					</Zoom>
				</div>
				<div className={`${classes.bodyText} ${classes.aboutDescriptionBox}`}>
					{about.description}
				</div>
				<Skills />
			</div>
		</>
	);
};
