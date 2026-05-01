import { useForm } from '@inertiajs/react';
import type { PageProps } from '../../pages.gen';
import { Layout } from '../Layout';

const PostsNew = ({ values, errors }: PageProps<'Posts/New'>) => {
	const form = useForm({
		title: values?.title,
		content: values?.content,
	});

	const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
		e.preventDefault();
		form.post('/posts');
	};

	return (
		<Layout>
			<h1 className="text-4xl font-bold text-slate-800 mt-8 text-center">Create New Post</h1>
			<div className="mx-auto mt-8 w-1/2">
				<form onSubmit={handleSubmit} className="space-y-6">
					<div>
						<label htmlFor="title" className="block text-sm font-medium text-slate-700">
							Title
						</label>
						<input
							type="text"
							id="title"
							name="title"
							value={form.data.title}
							onChange={(e) => form.setData('title', e.target.value)}
							className="mt-1 block w-full border border-slate-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
						/>
						{errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
					</div>
					<div>
						<label htmlFor="content" className="block text-sm font-medium text-slate-700">
							Content
						</label>
						<textarea
							id="content"
							name="content"
							value={form.data.content}
							onChange={(e) => form.setData('content', e.target.value)}
							className="mt-1 block w-full border border-slate-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
						/>
						{errors.content && <p className="text-red-500 text-sm mt-1">{errors.content}</p>}
					</div>
					<div>
						<button
							type="submit"
							className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              disabled={form.processing}
						>
							Create Post
						</button>
					</div>
				</form>
			</div>
		</Layout>
	);
};

export default PostsNew;
