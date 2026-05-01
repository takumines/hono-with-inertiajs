import type { PageProps} from '../../pages.gen';
import { Layout } from '../Layout';

const PostShow = ({ post }: PageProps<'Posts/Show'>) => {
  return (
    <Layout>
      <div className="mx-auto mt-8 w-1/2">
        <h1 className="text-4xl font-bold text-slate-800">{post.title}</h1>
        <p className="text-lg mt-4">{post.content}</p>
      </div>
    </Layout>
    );
}

export default PostShow;
