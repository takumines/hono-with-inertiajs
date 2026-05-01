type Post = {
	id: number;
	title: string;
	content: string;
};

export const posts: Post[] = [
	{
		id: 1,
		title: 'First Post',
		content: 'This is the content of the first post.',
	},
	{
		id: 2,
		title: 'Second Post',
		content: 'This is the content of the second post.',
	},
	{
		id: 3,
		title: 'Third Post',
		content: 'This is the content of the third post.',
	},
];

export const listPosts = () => posts;

export const findPostById = (id: number): Post | undefined => posts.find((post) => post.id === id);

export const createPost = (input: Omit<Post, 'id'>): Post => {
	const newPost: Post = {
		id: posts.length + 1,
		title: input.title,
		content: input.content,
	};
	posts.push(newPost);
	return newPost;
};
