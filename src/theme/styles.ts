import { makeStyles } from '@mui/styles';
import { colors } from '.';

/** Fills the element with the accent color from left to right on hover */
const fillOnHover = {
	backgroundColor: colors.Transparent,
	backgroundImage: `linear-gradient(${colors.Accent} 0 0)`,
	backgroundPosition: '0 50%',
	backgroundSize: '0 100%',
	backgroundRepeat: 'no-repeat',
	transition: 'color 0.3s, background-size 0.3s',
	'&:hover, &:focus-visible': {
		color: colors.Black,
		backgroundSize: '100% 100%'
	},
	'&:active': {
		color: colors.Black,
		backgroundSize: '100% 100%',
		backgroundImage: `linear-gradient(${colors.AccentDeep} 0 0)`
	}
};

export const useStyles: any = makeStyles(() => ({

	/*** Navbar ***/

	navbar: {
		boxShadow: 'none !important',
		transition: 'all 0.3s ease-out 0s !important',
		padding: '1rem 2rem !important'
	},
	brand: {
		height: '3em !important'
	},
	navbarToggler: {
		position: 'relative',
		margin: 'auto 0',
		borderColor: colors.Transparent,
		backgroundColor: colors.Transparent,
		'&:focus, &:active': {
			outline: '0 !important',
			boxShadow: 'none !important'
		},
		'& span': {
			display: 'block !important',
			backgroundColor: `${colors.Accent} !important`,
			height: '4px !important',
			width: '27px !important',
			marginTop: '5px !important',
			marginBottom: '5px !important',
			transform: 'rotate(0deg) !important',
			transition: 'transform 0.35s ease-in-out !important',
			left: '0 !important',
			opacity: '1 !important'
		},
		'&:not(.collapsed) span': {
			'&:nth-child(1)': {
				transform: 'translateY(4.5px) rotate(135deg) !important'
			},
			'&:nth-child(2)': {
				transform: 'translateY(-4.5px) rotate(-135deg) !important'
			}
		}
	},
	button: {
		...fillOnHover,
		display: 'inline-block',
		textTransform: 'lowercase',
		fontFamily: 'press-start !important',
		fontSize: '1rem',
		color: colors.Accent,
		border: 'none',
		padding: '5px 10px',
		// Current page
		'.active > &': {
			color: colors.Black,
			backgroundSize: '100% 100%'
		}
	},

	/*** Shared page layout ***/

	page: {
		width: '100%',
		maxWidth: '1100px',
		margin: '0 auto',
		padding: '0 clamp(1rem, 4vw, 3rem) 3rem',
		boxSizing: 'border-box'
	},
	pageTitle: {
		color: colors.Accent,
		fontFamily: 'press-start !important',
		textAlign: 'center',
		textTransform: 'lowercase',
		padding: '30px 0 1rem'
	},
	pageIntro: {
		maxWidth: '640px',
		margin: '0 auto 2.5rem !important',
		textAlign: 'center',
		lineHeight: '1.8 !important'
	},
	sectionTitle: {
		color: colors.Accent,
		fontFamily: 'press-start !important',
		fontSize: '1rem !important',
		textTransform: 'lowercase',
		textAlign: 'center',
		margin: '3rem 0 1.5rem !important'
	},
	cardGrid: {
		display: 'grid',
		gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))',
		gap: '1.5rem'
	},
	card: {
		display: 'flex',
		flexDirection: 'column',
		gap: '0.75rem',
		padding: '1.5rem',
		border: `2px solid ${colors.Accent}`,
		backgroundColor: colors.Panel,
		transition: 'transform 0.2s ease-out, box-shadow 0.2s ease, border-color 0.2s ease',
		'&:hover': {
			transform: 'translateY(-4px)',
			borderColor: colors.AccentDeep,
			boxShadow: `0 0 18px ${colors.AccentGlow}`
		}
	},
	cardIcon: {
		color: colors.Accent,
		fontSize: '2.25rem !important'
	},
	callToAction: {
		textAlign: 'center',
		marginTop: '3.5rem',
		'& > p': {
			marginBottom: '1.25rem !important'
		}
	},
	ctaButton: {
		...fillOnHover,
		display: 'inline-block',
		fontFamily: 'press-start',
		fontSize: '0.85rem',
		textTransform: 'lowercase',
		textDecoration: 'none',
		color: colors.Accent,
		border: `2px solid ${colors.Accent}`,
		padding: '0.85rem 1.25rem',
		'&:hover, &:focus-visible, &:active': {
			color: colors.Black,
			textDecoration: 'none'
		}
	},

	/*** Home ***/

	homeContainer: {
		minHeight: '75vh',
		display: 'flex'
	},
	homeTagline: {
		margin: '1.5rem 0 2.5rem !important',
		color: `${colors.White} !important`,
		lineHeight: '1.8 !important'
	},
	homeActions: {
		display: 'flex',
		flexWrap: 'wrap',
		justifyContent: 'center',
		gap: '1rem'
	},

	/*** Cards: items & tags ***/

	itemHeader: {
		fontFamily: 'press-start !important',
		fontSize: '0.9rem !important',
		lineHeight: '1.5 !important',
		color: colors.White
	},
	skillTags: {
		display: 'flex',
		flexWrap: 'wrap',
		gap: '0.5rem',
		marginTop: 'auto',
		paddingTop: '0.5rem'
	},
	skillTag: {
		display: 'inline-flex',
		alignItems: 'center',
		justifyContent: 'center',
		textAlign: 'center',
		minWidth: '4.75rem',
		minHeight: '2rem',
		padding: '0.4rem 0.75rem',
		border: `1px solid ${colors.Accent}`,
		borderRadius: '4px',
		backgroundColor: colors.Panel,
		fontFamily: 'monospace',
		fontSize: '0.7rem',
		color: colors.White,
		lineHeight: 1.2,
		cursor: 'pointer',
		userSelect: 'none',
		willChange: 'transform',
		transition: 'transform 0.2s ease-out, border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease',
		'&:hover': {
			borderColor: colors.AccentDeep,
			backgroundColor: colors.AccentWash,
			boxShadow: `0 0 14px ${colors.AccentGlow}`
		}
	},
	projectLinksRow: {
		display: 'flex',
		flexDirection: 'row',
		alignItems: 'center',
		gap: '0.5rem'
	},
	projectLinkButton: {
		display: 'inline-flex',
		alignItems: 'center',
		gap: '0.35rem',
		padding: '0.3rem 0.55rem',
		border: `1px solid ${colors.Accent}`,
		borderRadius: '4px',
		backgroundColor: colors.Panel,
		transition: 'background-color 0.2s ease, border-color 0.2s ease',
		'&:hover': {
			backgroundColor: colors.AccentWash,
			borderColor: colors.AccentDeep
		}
	},
	projectLinkIconButton: {
		display: 'inline-flex',
		alignItems: 'center',
		justifyContent: 'center',
		width: '2rem',
		height: '2rem',
		padding: '0.35rem',
		border: `1px solid ${colors.Accent}`,
		borderRadius: '4px',
		backgroundColor: colors.Panel,
		transition: 'background-color 0.2s ease, border-color 0.2s ease',
		'&:hover': {
			backgroundColor: colors.AccentWash,
			borderColor: colors.AccentDeep
		}
	},
	projectLinkIconMui: {
		color: colors.Accent,
		fontSize: '0.95rem !important'
	},
	projectLinkLabel: {
		fontFamily: 'monospace !important',
		fontSize: '0.65rem !important',
		color: colors.Accent,
		lineHeight: 1
	},
	projectGithubIcon: {
		display: 'block',
		width: '1.15rem',
		height: '1.15rem'
	},
	bulletPoint: {
		display: 'flex'
	},

	/*** About ***/

	aboutBox: {
		textAlign: 'center'
	},
	avatar: {
		height: 'min(40vmin, 260px) !important',
		width: 'min(40vmin, 260px) !important',
		margin: '2.5vh auto'
	},
	aboutDescriptionBox: {
		maxWidth: '720px',
		margin: '0 auto',
		padding: '1.5rem',
		textAlign: 'left',
		whiteSpace: 'pre-line',
		lineHeight: 1.8,
		border: `3px solid ${colors.Accent}`,
		borderRadius: '10px',
		backgroundColor: colors.Panel
	},

	/*** Contact ***/

	linksList: {
		width: 'fit-content',
		maxWidth: '100%',
		margin: '2.5rem auto 0 !important',
		padding: '0.5rem 1rem !important',
		border: `3px solid ${colors.Accent}`,
		borderRadius: '10px',
		backgroundColor: colors.Panel
	},
	linkIcon: {
		display: 'flex',
		height: 'inherit',
		width: 'inherit'
	},

	/*** Footer ***/

	footer: {
		textAlign: 'center'
	},
	copyright: {
		color: colors.Accent,
		fontFamily: 'press-start !important',
		fontSize: '1rem !important',
		padding: '2.5vh 2.5vw'
	},

	/*** Overlay scrollbar (drawn over the page, takes no layout width) ***/

	scrollTrack: {
		position: 'fixed',
		top: 0,
		right: 0,
		bottom: 0,
		width: '14px',
		// Below the CRT scanlines (z-index 100) so it gets the same effect; they ignore pointer events
		zIndex: 99,
		touchAction: 'none',
		'&:hover $scrollThumb, &[data-active="true"] $scrollThumb': {
			opacity: 1
		},
		'&:hover $scrollThumb, &[data-dragging="true"] $scrollThumb': {
			width: '9px',
			backgroundColor: colors.Accent
		}
	},
	scrollThumb: {
		position: 'absolute',
		top: 0,
		right: '3px',
		width: '6px',
		minHeight: '32px',
		borderRadius: '2px',
		backgroundColor: colors.AccentDeep,
		boxShadow: `0 0 10px ${colors.AccentGlow}`,
		opacity: 0.55,
		willChange: 'transform',
		transition: 'opacity 0.3s ease, width 0.15s ease, background-color 0.15s ease'
	},

	/*** 404 ***/

	errorBox: {
		textAlign: 'center',
		margin: '2.5vh auto',
		padding: '5vh 0',
		animation: '$upDown 5s ease-in-out infinite'
	},
	notFoundTitle: {
		fontFamily: 'press-start !important',
		fontSize: '4rem !important',
		color: colors.Accent
	},
	notFoundSubtitle: {
		fontFamily: 'press-start !important',
		fontSize: '2rem !important',
		color: colors.Accent
	},
	notFoundImage: {
		width: '66vw',
		marginTop: '5vh'
	},
	'@keyframes upDown': {
		'0%': {
			transform: 'translateY(-2.5vh)'
		},
		'50%': {
			transform: 'translateY(2.5vh)'
		},
		'100%': {
			transform: 'translateY(-2.5vh)'
		}
	},

	/*** Other ***/

	bodyText: {
		fontFamily: 'press-start !important',
		fontSize: '0.75rem !important',
		lineHeight: '1.7 !important',
		color: colors.White
	},
	center: {
		textAlign: 'center',
		marginBottom: '3vh'
	},
	textButton: {
		display: 'inline-block',
		backgroundColor: colors.Transparent,
		backgroundImage: `linear-gradient(${colors.Accent} 0 0)`,
		backgroundPosition: '0 100%',
		backgroundSize: '0 2px',
		backgroundRepeat: 'no-repeat',
		transition: 'background-size 0.3s',
		'&:hover': {
			color: colors.Accent,
			backgroundSize: '100% 2px'
		},
		'&:active': {
			color: colors.AccentDeep,
			backgroundSize: '100% 2px',
			backgroundImage: `linear-gradient(${colors.AccentDeep} 0 0)`
		}
	}
}));
