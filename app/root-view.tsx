import { type PageObject, type RootView, serializePage } from '@hono/inertia';
import { renderToString } from 'react-dom/server';
import { Link, ReactRefresh, Script, ViteClient } from 'vite-ssr-components/react';

const Document = ({ page }: { page: PageObject }) => (
	<html lang="ja">
		<head>
			<meta charSet="utf-8" />
			<meta name="viewport" content="width=device-width, initial-scale=1" />
			<link rel="icon" href="data:," />
			<title>Hono x Inertia</title>
			<ViteClient />
			<ReactRefresh />
			<Link rel="stylesheet" href="/app/styles.css" />
			<Script src="/app/client.tsx" />
		</head>
		<body>
			<div id="app" />
			<script
				data-page="app"
				type="application/json"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: Inertia protocol requires raw JSON in the script body
				dangerouslySetInnerHTML={{ __html: serializePage(page) }}
			/>
		</body>
	</html>
);

export const rootView: RootView = (page) =>
	`<!DOCTYPE html>${renderToString(<Document page={page} />)}`;
