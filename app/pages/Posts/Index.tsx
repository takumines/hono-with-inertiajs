import { Link } from '@inertiajs/react';
import type { PageProps } from '../../pages.gen';
import { Layout } from '../Layout';

const PostsIndex = ({ posts }: PageProps<'Posts/Index'>) => {
	return (
		<Layout>
			<div>
				<h1 className="text-4xl font-bold text-slate-800 mt-8 text-center">Posts</h1>
				<div className="mx-auto mt-8 w-1/2">
					<div className="flex justify-end mb-4">
						<button type='button' className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
							<Link href="/posts/new">Create New Post</Link>
						</button>
					</div>
					<ul className="text-lg">
						{posts.map((post) => (
							<li key={post.id}>
								<Link href={`/posts/${post.id}`} className="text-blue-500 hover:underline">
									<p>{post.title}</p>
								</Link>
								<p className="text-sm text-slate-600">{post.content}</p>
							</li>
						))}
					</ul>
				</div>
			</div>
		</Layout>
	);
};

export default PostsIndex;
