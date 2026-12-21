import React from 'react';
import { Typography, List, ListItem, Icon, Link as MuiLink, Fade } from '@mui/material';
import TabTitle from '../TabTitle';
import { useStyles } from '../../theme';
import about from '../../db/about.json';

export const Contact: React.FC = (): JSX.Element => {
	const classes: any = useStyles();
	const title: string = 'Contact';
	const transitionDelay: number = 50;
	const email = about.links.find((link: any) => link.ref?.startsWith('mailto:'));

	return (
		<>
			<TabTitle title={title} />
			<div className={classes.page}>
				<Typography className={classes.pageTitle} variant='h4' component='h1'>
					{title}
				</Typography>
				<Typography className={`${classes.bodyText} ${classes.pageIntro}`}>
					{about.contact}
				</Typography>
				{email && (
					<div className={classes.aboutBox}>
						<a className={classes.ctaButton} href={email.ref}>send an email</a>
					</div>
				)}
				<List className={classes.linksList}>
					{about.links.map((link: any, lIndex: number) => (
						<Fade key={lIndex} in={true} style={{ transitionDelay: `${transitionDelay * lIndex}ms` }}>
							<ListItem>
								<Icon>
									<img className={classes.linkIcon} alt={link.title} src={require(`../../${link['icon-path']}`)} />
								</Icon>
								{link.ref ? (
									<MuiLink href={link.ref} target='_blank' rel='noreferrer' underline='none'>
										&nbsp;&nbsp;
										<span className={`${classes.bodyText} ${classes.textButton}`}>{link.value}</span>
									</MuiLink>
								) : (
									<Typography className={classes.bodyText}>&nbsp;&nbsp;{link.value}</Typography>
								)}
							</ListItem>
						</Fade>
					))}
				</List>
			</div>
		</>
	);
};
