import React from 'react';
import { Box, Typography } from '@mui/material';
import { useStyles } from '../../theme';
import about from '../../db/about.json';

export const Footer: React.FC = (): JSX.Element => {
	const classes: any = useStyles();
	const year: number = new Date().getFullYear();
	const author: string = about.name;

	return (
		<Box className={classes.footer}>
			<Typography className={classes.copyright}>
                Copyright © {year} {author}
			</Typography>
		</Box>
	);
};
