import { inertiaPages } from '@hono/inertia/vite';
import devServer from '@hono/vite-dev-server';
import bunAdapter from '@hono/vite-dev-server/bun';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react-swc';
import { defineConfig } from 'vite';
import ssrPlugin from 'vite-ssr-components/plugin';

export default defineConfig({
	plugins: [
		devServer({
			entry: 'app/server.ts',
			adapter: bunAdapter,
		}),
		react(),
		tailwindcss(),
		inertiaPages(),
		ssrPlugin(),
	],
});
