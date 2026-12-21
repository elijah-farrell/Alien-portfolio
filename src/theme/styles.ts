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

/** Small uppercase monospace text for labels, chips and counters */
const monoLabel = {
	fontFamily: 'monospace',
	fontSize: '0.72rem',
	letterSpacing: '0.2em',
	textTransform: 'uppercase' as const,
	lineHeight: 1.4
};

export const useStyles: any = makeStyles(() => ({

	/*** Navbar ***/

	navbar: {
		boxShadow: 'none !important',
		transition: 'all 0.3s ease-out 0s !important',
		padding: '1rem 2rem !important',
		'@media (max-width: 420px)': {
			padding: '1rem 0.25rem !important'
		}
	},
	brand: {
		height: '3em !important',
		'@media (max-width: 360px)': {
			height: '2.5em !important'
		}
	},
	brandLink: {
		'@media (max-width: 360px)': {
			marginRight: '0.5rem !important'
		}
	},
	// Sits between the logo and the menu button on phones, at the far right on desktop
	paletteSwitcher: {
		display: 'flex',
		alignItems: 'center',
		gap: '0.6rem',
		marginLeft: 'auto',
		marginRight: '0.75rem',
		'@media (max-width: 360px)': {
			gap: '0.45rem',
			marginRight: '0.4rem'
		},
		'@media (min-width: 992px)': {
			order: 3,
			marginLeft: '1rem',
			marginRight: 0
		}
	},
	paletteSwatch: {
		width: '14px',
		height: '14px',
		padding: 0,
		border: '2px solid rgba(0, 0, 0, 0.55)',
		borderRadius: 0,
		outline: '2px solid transparent',
		outlineOffset: '3px',
		transition: 'transform 0.15s ease, outline-color 0.15s ease',
		'&:hover': {
			transform: 'scale(1.25)'
		},
		'&[aria-pressed="true"], &:focus-visible': {
			outlineColor: 'currentColor'
		}
	},
	navbarToggler: {
		position: 'relative',
		margin: 'auto 0',
		borderColor: colors.Transparent,
		backgroundColor: colors.Transparent,
		'@media (max-width: 360px)': {
			padding: '0.25rem 0.4rem !important'
		},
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
	pageHeader: {
		textAlign: 'center',
		padding: '30px 0 0',
		marginBottom: '2.75rem'
	},
	pageChip: {
		...monoLabel,
		display: 'inline-block',
		padding: '0.35rem 0.85rem',
		border: `1px solid ${colors.AccentLine}`,
		borderRadius: '999px',
		backgroundColor: colors.Panel,
		color: colors.Accent,
		'& b': {
			color: colors.White
		}
	},
	pageTitle: {
		color: colors.Accent,
		fontFamily: 'press-start !important',
		textTransform: 'lowercase',
		lineHeight: '1.3 !important',
		margin: '1.25rem 0 1rem !important'
	},
	pageIntro: {
		maxWidth: '640px',
		margin: '0 auto !important',
		lineHeight: '1.8 !important'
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
	panel: {
		border: `2px solid ${colors.Accent}`,
		backgroundColor: colors.Panel,
		padding: 'clamp(1.25rem, 4vw, 2rem)'
	},
	callToAction: {
		textAlign: 'center',
		marginTop: '3.5rem',
		'& > p': {
			marginBottom: '1.5rem !important'
		}
	},
	// Solid pixel button with a hard offset shadow; the page's main action
	ctaPrimary: {
		display: 'inline-flex',
		alignItems: 'center',
		gap: '0.75rem',
		fontFamily: 'press-start',
		fontSize: '0.85rem',
		lineHeight: 1.4,
		textTransform: 'lowercase',
		textDecoration: 'none',
		color: colors.Black,
		backgroundColor: colors.Accent,
		border: 'none',
		padding: '1.05rem 1.6rem',
		boxShadow: `5px 5px 0 ${colors.AccentDeep}`,
		transition: 'transform 0.15s ease, box-shadow 0.15s ease',
		'&:hover, &:focus-visible': {
			color: colors.Black,
			textDecoration: 'none',
			transform: 'translate(-2px, -2px)',
			boxShadow: `7px 7px 0 ${colors.AccentDeep}, 0 0 28px ${colors.AccentGlow}`
		},
		'&:focus-visible': {
			outline: `2px solid ${colors.White}`,
			outlineOffset: '6px'
		},
		'&:hover $ctaArrow, &:focus-visible $ctaArrow': {
			transform: 'translateX(4px)'
		},
		'&:active': {
			transform: 'translate(3px, 3px)',
			boxShadow: `2px 2px 0 ${colors.AccentDeep}`
		}
	},
	ctaArrow: {
		fontSize: '1.15em !important',
		transition: 'transform 0.2s ease'
	},
	ctaBlock: {
		width: '100%',
		justifyContent: 'center'
	},

	/*** Home ***/

	homeContainer: {
		minHeight: '75vh',
		display: 'flex'
	},
	homeTerminal: {
		fontFamily: 'press-start',
		fontSize: 'clamp(0.75rem, 2.6vw, 1rem)',
		lineHeight: 1.6,
		minHeight: '1.6em',
		color: colors.White,
		margin: '1.5rem 0 2.75rem'
	},
	homePrompt: {
		color: colors.Accent,
		marginRight: '0.6em'
	},
	cursor: {
		display: 'inline-block',
		width: '0.6em',
		height: '1em',
		marginLeft: '0.15em',
		verticalAlign: '-0.1em',
		backgroundColor: colors.Accent,
		animation: '$blink 1s steps(1) infinite'
	},
	'@keyframes blink': {
		'50%': {
			opacity: 0
		}
	},

	/*** Projects ***/

	itemHeader: {
		fontFamily: 'press-start !important',
		fontSize: '0.9rem !important',
		lineHeight: '1.5 !important',
		color: colors.White
	},
	projectTags: {
		display: 'flex',
		flexWrap: 'wrap',
		gap: '0.5rem',
		marginTop: 'auto',
		paddingTop: '0.5rem'
	},
	projectTag: {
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
	iconButton: {
		display: 'inline-flex',
		alignItems: 'center',
		justifyContent: 'center',
		width: '2.25rem',
		height: '2.25rem',
		padding: '0.4rem',
		border: `1px solid ${colors.Accent}`,
		borderRadius: '4px',
		backgroundColor: colors.Panel,
		transition: 'background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease',
		'&:hover, &:focus-visible': {
			backgroundColor: colors.AccentWash,
			borderColor: colors.AccentDeep,
			boxShadow: `0 0 12px ${colors.AccentGlow}`
		}
	},
	iconButtonImage: {
		display: 'block',
		width: '1.15rem',
		height: '1.15rem'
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
	bulletPoint: {
		display: 'flex'
	},

	/*** Contact ***/

	contactGrid: {
		display: 'grid',
		gap: '2rem',
		alignItems: 'start',
		'@media (min-width: 900px)': {
			gridTemplateColumns: 'minmax(0, 0.85fr) minmax(0, 1.15fr)'
		}
	},
	// The form comes first in the page (and on phones); on desktop the alien card sits to its left
	contactMain: {
		'@media (min-width: 900px)': {
			gridColumn: 2,
			gridRow: 1
		}
	},
	contactAbout: {
		textAlign: 'center',
		'@media (min-width: 900px)': {
			gridColumn: 1,
			gridRow: 1
		}
	},
	contactAvatar: {
		width: '150px !important',
		height: '150px !important',
		margin: '0.5rem auto 0',
		boxShadow: `0 0 0 2px ${colors.Accent}, 0 0 36px ${colors.AccentGlow}`,
		animation: '$float 6s ease-in-out infinite'
	},
	'@keyframes float': {
		'0%, 100%': {
			transform: 'translateY(-5px)'
		},
		'50%': {
			transform: 'translateY(5px)'
		}
	},
	contactName: {
		fontSize: '1.1rem !important',
		padding: '1.5rem 0 1rem !important'
	},
	contactBio: {
		textAlign: 'left',
		whiteSpace: 'pre-line',
		fontSize: '0.68rem !important',
		lineHeight: '1.9 !important'
	},
	contactLinks: {
		display: 'flex',
		justifyContent: 'center',
		gap: '0.75rem',
		marginTop: '1.5rem'
	},
	contactAside: {
		fontFamily: 'monospace !important',
		fontSize: '0.85rem !important',
		textAlign: 'center',
		color: 'rgba(255, 255, 255, 0.7)',
		margin: '1.75rem 0 0 !important',
		'& a': {
			color: colors.Accent,
			fontWeight: 700,
			textDecoration: 'none',
			borderBottom: `1px solid ${colors.AccentLine}`,
			transition: 'border-color 0.2s ease'
		},
		'& a:hover, & a:focus-visible': {
			color: colors.Accent,
			borderBottomColor: colors.Accent
		}
	},
	formTop: {
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'space-between',
		marginBottom: '1.75rem'
	},
	progress: {
		display: 'flex',
		alignItems: 'center',
		gap: '6px'
	},
	progressStep: {
		width: '8px',
		height: '6px',
		backgroundColor: colors.Accent,
		opacity: 0.3,
		transition: 'width 0.3s ease, opacity 0.3s ease'
	},
	progressStepOn: {
		width: '30px',
		opacity: 1
	},
	monoLabel: {
		...monoLabel,
		color: colors.Accent
	},
	formStep: {
		animation: '$stepIn 0.35s ease-out'
	},
	'@keyframes stepIn': {
		from: {
			opacity: 0,
			transform: 'translateX(12px)'
		},
		to: {
			opacity: 1,
			transform: 'none'
		}
	},
	fieldLabel: {
		...monoLabel,
		display: 'block',
		color: colors.Accent,
		marginBottom: '0.75rem'
	},
	field: {
		display: 'block',
		width: '100%',
		boxSizing: 'border-box',
		padding: '0.95rem 1rem',
		fontFamily: 'press-start',
		fontSize: '0.75rem',
		lineHeight: 1.7,
		color: colors.White,
		backgroundColor: 'rgba(0, 0, 0, 0.35)',
		border: `2px solid ${colors.AccentLine}`,
		borderRadius: 0,
		outline: 'none',
		resize: 'vertical',
		transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
		'&::placeholder': {
			color: 'rgba(255, 255, 255, 0.35)'
		},
		'&:focus': {
			borderColor: colors.Accent,
			boxShadow: `0 0 16px ${colors.AccentGlow}`
		}
	},
	topicGrid: {
		display: 'flex',
		flexWrap: 'wrap',
		gap: '0.6rem'
	},
	topicOption: {
		padding: '0.6rem 0.9rem',
		fontFamily: 'monospace',
		fontSize: '0.8rem',
		color: colors.White,
		backgroundColor: 'rgba(0, 0, 0, 0.35)',
		border: `1px solid ${colors.AccentLine}`,
		transition: 'background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease',
		'&:hover, &:focus-visible': {
			borderColor: colors.Accent,
			backgroundColor: colors.AccentWash,
			outline: 'none'
		},
		'&[aria-pressed="true"]': {
			color: colors.Black,
			backgroundColor: colors.Accent,
			borderColor: colors.Accent
		}
	},
	fieldError: {
		...monoLabel,
		color: colors.AccentSoft,
		margin: '0.85rem 0 0 !important'
	},
	formActions: {
		display: 'flex',
		flexDirection: 'column',
		alignItems: 'center',
		gap: '1rem',
		marginTop: '1.75rem'
	},
	textAction: {
		...monoLabel,
		color: colors.Accent,
		background: 'none',
		border: 'none',
		padding: '0.25rem',
		opacity: 0.8,
		'&:hover, &:focus-visible': {
			opacity: 1,
			textDecoration: 'underline'
		}
	},
	formDone: {
		textAlign: 'center',
		'& > p': {
			marginBottom: '1.25rem !important'
		}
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
	}
}));
