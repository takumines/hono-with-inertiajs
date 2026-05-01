import { inertia } from '@hono/inertia';
import { zValidator } from '@hono/zod-validator';
import { Hono } from 'hono';
import { z } from 'zod';
import { createPost, findPostById, listPosts } from './data/post';
import { rootView } from './root-view';

const app = new Hono();

app.use(inertia({ rootView }));

const postInput = z.object({
	title: z.string().min(1, 'Title is required'),
	content: z.string().min(1, 'Content is required'),
});

const routes = app
	.get('/', (c) => c.render('Home', { message: 'Hello, Inertia x Hono' }))
	.get('/posts', (c) => c.render('Posts/Index', { posts: listPosts() }))
	.get('/posts/:id{[0-9]+}', (c) => {
		const id = Number(c.req.param('id'));
		const post = findPostById(id);
		if (!post) return c.notFound();

		return c.render('Posts/Show', { post });
	})
	.get('/posts/new', (c) =>
		c.render('Posts/New', {
			values: { title: '', content: '' },
			errors: {} as Record<string, string>,
		}),
	)
	.post(
		'/posts',
		zValidator('json', postInput, (result, c) => {
      if (!result.success) {
        const fieldErrors = z.flattenError(result.error).fieldErrors
        const errors: Record<string, string> = {}
        for (const [key, messages] of Object.entries(fieldErrors)) {
          if (messages && messages.length > 0) errors[key] = messages[0]
        }
        const raw = (result as { data?: Record<string, unknown> }).data ?? {}
        return c.render('Posts/New', {
          values: {
            title: typeof raw.title === 'string' ? raw.title : '',
            content: typeof raw.content === 'string' ? raw.content : '',
          },
          errors
        })
      }
    }),
		(c) => {
			const input = c.req.valid('json');
			const newPost = createPost(input);
			return c.redirect(`/posts/${newPost.id}`, 303);
		},
	);

export default routes;
