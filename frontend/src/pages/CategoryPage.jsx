import { useEffect } from "react";
import { useProductStore } from "../stores/useProductStore";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import ProductCard from "../components/ProductCard";

const CategoryPage = () => {
	const { fetchProductsByCategory, products } = useProductStore();

	const { category } = useParams();

	useEffect(() => {
		fetchProductsByCategory(category);
	}, [fetchProductsByCategory, category]);

	console.log("products:", products);
	return (
	    <div className='min-h-screen bg-(--bg)'>
		    <div className='relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16'>
					<motion.header
						className='mb-8 text-center'
						initial={{ opacity: 0, y: -18 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8 }}
					>
						<h1 className='text-4xl sm:text-5xl font-extrabold accent-gradient'>
							{category.charAt(0).toUpperCase() + category.slice(1)}
						</h1>
						<p className='mt-3 text-sm text-(--muted) max-w-2xl mx-auto'>
							Curated picks from the <span className='text-(--accent) font-medium'>neon collection</span>. Browse top items in this category.
						</p>
					</motion.header>

					<motion.section
						className='panel rounded-2xl p-6'
						initial={{ opacity: 0, y: 16 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.7, delay: 0.1 }}
					>
						<motion.div
							className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center'
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{ duration: 0.6, delay: 0.2 }}
						>
							{products?.length === 0 && (
								<div className='col-span-full py-20 flex flex-col items-center justify-center'>
									<div className='text-6xl mb-4 text-(--accent) opacity-90'>∅</div>
									<h2 className='text-2xl font-semibold text-(--text)'>No products found</h2>
									<p className='mt-2 text-sm text-(--muted)'>Check back later or try a different category.</p>
								</div>
							)}

							{products?.map((product) => (
								<ProductCard key={product._id} product={product} />
							))}
						</motion.div>
					</motion.section>
				</div>
			</div>
	);
};
export default CategoryPage;