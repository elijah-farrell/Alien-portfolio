import React from 'react';
import { Link } from 'react-router-dom';
import { Typography, Zoom } from '@mui/material';
import { SvgIconComponent } from '@mui/icons-material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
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
import PageHeader from '../PageHeader';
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
	const transitionDelay: number = 50;

	return (
		<>
			<TabTitle title='Services' />
			<div className={classes.page}>
				<PageHeader title='Services' intro='What I can help you with.' />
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
					<Link className={classes.ctaPrimary} to='/contact'>
						get in touch
						<ArrowForwardIcon className={classes.ctaArrow} />
					</Link>
				</div>
			</div>
		</>
	);
};
