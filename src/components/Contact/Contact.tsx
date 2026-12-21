import React from 'react';
import { Avatar, Tooltip, Typography } from '@mui/material';
import TabTitle from '../TabTitle';
import PageHeader from '../PageHeader';
import { ContactForm } from './ContactForm';
import { useStyles } from '../../theme';
import avatar from '../../assets/images/alien.png';
import about from '../../db/about.json';

interface AboutLink {
	title: string,
	value: string,
	ref: string,
	'icon-path': string
}

export const Contact: React.FC = (): JSX.Element => {
	const classes: any = useStyles();
	const links: AboutLink[] = about.links;
	const email: AboutLink | undefined = links.find((link: AboutLink) => link.ref?.startsWith('mailto:'));

	return (
		<>
			<TabTitle title='Contact' />
			<div className={classes.page}>
				<PageHeader title='Get in touch' intro={about.contact} />
				<div className={classes.contactGrid}>
					<div className={classes.contactMain}>
						{email && <ContactForm email={email.ref} />}
						{about.booking && (
							<Typography className={classes.contactAside} component='p'>
								Rather talk? <a href={about.booking} target='_blank' rel='noreferrer'>Book a call &#8599;</a>
							</Typography>
						)}
					</div>
					<aside className={`${classes.panel} ${classes.contactAbout}`}>
						<Avatar
							className={`${classes.contactAvatar} palette-image`}
							src={avatar}
							alt=''
						/>
						<h2 className={`about-name-glitch ${classes.contactName}`}>{about.name}</h2>
						<Typography className={`${classes.bodyText} ${classes.contactBio}`}>
							{about.description}
						</Typography>
						<div className={classes.contactLinks}>
							{links.map((link: AboutLink) => (
								<Tooltip key={link.title} title={link.value} arrow>
									<a
										className={classes.iconButton}
										href={link.ref}
										target={link.ref.startsWith('mailto:') ? undefined : '_blank'}
										rel='noreferrer'
										aria-label={`${link.title}: ${link.value}`}
									>
										<img className={classes.iconButtonImage} src={require(`../../${link['icon-path']}`)} alt='' />
									</a>
								</Tooltip>
							))}
						</div>
					</aside>
				</div>
			</div>
		</>
	);
};
