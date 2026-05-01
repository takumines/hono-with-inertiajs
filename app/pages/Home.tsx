import { Layout } from './Layout';

type Props = {
	message: string;
};

const Home = ({ message }: Props) => {
	return (
		<Layout>
			<div className="flex justify-center mt-24">
				<h1 className="text-3xl font-bold text-slate-800">{message}</h1>
			</div>
		</Layout>
	);
}

export default Home;
