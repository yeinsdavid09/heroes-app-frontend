import path from 'path';
import tailwindcss from '@tailwindcss/vite';

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';

// https://vite.dev/config/
export default defineConfig({
	plugins: [react(), tailwindcss()],
	resolve: {
		alias: {
			'@': path.resolve(__dirname, './src'),
			'@layout': path.resolve(__dirname, './src/app/modules/layout'),
			'@home': path.resolve(__dirname, './src/app/modules/product/home'),
			'@heroes': path.resolve(__dirname, './src/app/modules/product/heroes'),
			'@shared': path.resolve(__dirname, './src/app/shared'),
		},
	},
});
