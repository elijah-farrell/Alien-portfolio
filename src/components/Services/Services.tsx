import React from 'react';
import { Link } from 'react-router-dom';
import { Typography, Zoom } from '@mui/material';
import { SvgIconComponent } from '@mui/icons-material';
import LanguageIcon from '@mui/icons-material/Language';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import RouterIcon from '@mui/icons-material/Router';
import CloudIcon from '@mui/icons-material/Cloud';
import SecurityIcon from '@mui/icons-material/Security';
import CodeIcon from '@mui/icons-material/Code';
import DevicesIcon from '@mui/icons-material/Devices';
import StorageIcon from '@mui/icons-material/Storage';
import BrushIcon from '@mui/icons-material/Brush';
import BuildIcon from '@mui/icons-material/Build';
import SettingsIcon from '@mui/icons-material/Settings';
import TabTitle from '../TabTitle';
import BulletedList from '../BulletedList';
import { useStyles } from '../../theme';
import services from '../../db/services.json';

/** Names you can use for "icon" in services.json */
const icons: Record<string, SvgIconComponent> = {
	web: LanguageIcon,
	support: SupportAgentIcon,
	network: RouterIcon,
	cloud: CloudIcon,
	security: SecurityIcon,
	code: CodeIcon,
	devices: DevicesIcon,
	data: StorageIcon,
	design: BrushIcon,
	repair: BuildIcon,
	settings: SettingsIcon
};

export const Services: React.FC = (): JSX.Element => {
	const classes: any = useStyles();
	const title: string = 'Services';
	const transitionDelay: number = 50;

	return (
		<>
			<TabTitle title={title} />
			<div className={classes.page}>
				<Typography className={classes.pageTitle} variant='h4' component='h1'>
					{title}
				</Typography>
				<Typography className={`${classes.bodyText} ${classes.pageIntro}`}>
					What I can help you with.
				</Typography>
				<div className={classes.cardGrid}>
					{services.map((service: any, sIndex: number) => {
						const Icon: SvgIconComponent = icons[service.icon] || SettingsIcon;
						return (
							<Zoom key={sIndex} in={true} style={{ transitionDelay: `${transitionDelay * sIndex}ms` }}>
								<article className={classes.card}>
									<Icon className={classes.cardIcon} />
									<Typography className={classes.itemHeader} component='h2'>{service.title}</Typography>
									<Typography className={classes.bodyText}>{service.description}</Typography>
									{service.features?.length > 0 && (
										<div>
											<BulletedList items={service.features} />
										</div>
									)}
								</article>
							</Zoom>
						);
					})}
				</div>
				<div className={classes.callToAction}>
					<Typography className={classes.bodyText}>Need something that isn&apos;t listed?</Typography>
					<Link className={classes.ctaButton} to='/contact'>get in touch</Link>
				</div>
			</div>
		</>
	);
};
