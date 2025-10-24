import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import axios from "../lib/axios";
import toast from "react-hot-toast";
import LoadingSpinner from "./LoadingSpinner";

const PeopleAlsoBought = () => {
	const [recommendations, setRecommendations] = useState([]);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		const fetchRecommendations = async () => {
			try {
				const res = await axios.get("/products/recommendations");
				setRecommendations(res.data);
			} catch (error) {
				toast.error(error?.response?.data?.message || "An error occurred while fetching recommendations");
			} finally {
				setIsLoading(false);
			}
		};

		fetchRecommendations();
	}, []);

	if (isLoading) return <LoadingSpinner />;

	return (
		<section className='mt-8'>
			<div className='flex items-center justify-between mb-4'>
				<h3 className='text-2xl font-extrabold accent-gradient'>People also bought</h3>
				<p className='text-sm text-(--muted) hidden sm:block'>Hand-picked suggestions you might like</p>
			</div>

			<div className='panel rounded-2xl p-5'>
				<div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
					{recommendations.map((product) => (
						<div key={product._id} className='w-full'>
							<ProductCard product={product} />
						</div>
					))}
				</div>
			</div>
		</section>
	);
};
export default PeopleAlsoBought;