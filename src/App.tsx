import React from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { Router, Footer, Particles, ScrollBar } from './components';
import { PaletteProvider } from './theme';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

const App: React.FC = (): JSX.Element => {
	return (
		<HelmetProvider>
			<PaletteProvider>
				<Router />
				<Footer />
				<Particles />
				<ScrollBar />
			</PaletteProvider>
		</HelmetProvider>
	);
};

export default App;
