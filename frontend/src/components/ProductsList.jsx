import { motion } from "framer-motion";
import { Trash, Star } from "lucide-react";
import { useProductStore } from "../stores/useProductStore";

const ProductsList = () => {
	const { deleteProduct, toggleFeaturedProduct, products } = useProductStore();

	console.log("products", products);

	return (
		<motion.div
			className='shadow-lg rounded-lg overflow-hidden max-w-4xl mx-auto panel'
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.8 }}
			style={{ background: 'var(--card)' }}
		>
			<table className='min-w-full'>
				<thead style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
					<tr>
						<th scope='col' className='px-6 py-3 text-left text-xs font-medium uppercase tracking-wider' style={{ color: 'var(--muted)' }}>
							Product
						</th>
						<th scope='col' className='px-6 py-3 text-left text-xs font-medium uppercase tracking-wider' style={{ color: 'var(--muted)' }}>
							Price
						</th>
						<th scope='col' className='px-6 py-3 text-left text-xs font-medium uppercase tracking-wider' style={{ color: 'var(--muted)' }}>
							Category
						</th>

						<th scope='col' className='px-6 py-3 text-left text-xs font-medium uppercase tracking-wider' style={{ color: 'var(--muted)' }}>
							Featured
						</th>
						<th scope='col' className='px-6 py-3 text-left text-xs font-medium uppercase tracking-wider' style={{ color: 'var(--muted)' }}>
							Actions
						</th>
					</tr>
				</thead>
				<tbody>
					{products?.map((product) => (
						<tr key={product._id} className='hover:opacity-95' style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
							<td className='px-6 py-4 whitespace-nowrap'>
								<div className='flex items-center'>
									<div className='shrink-0 h-10 w-10'>
										<img
											className='h-10 w-10 rounded-full object-cover'
											src={product.image}
											alt={product.name}
										/>
									</div>
									<div className='ml-4'>
										<div className='text-sm font-medium' style={{ color: 'var(--text)' }}>{product.name}</div>
									</div>
								</div>
							</td>
							<td className='px-6 py-4 whitespace-nowrap'>
								<div className='text-sm' style={{ color: 'var(--muted)' }}>${product.price.toFixed(2)}</div>
							</td>
							<td className='px-6 py-4 whitespace-nowrap'>
								<div className='text-sm' style={{ color: 'var(--muted)' }}>{product.category}</div>
							</td>
							<td className='px-6 py-4 whitespace-nowrap'>
								<button
									onClick={() => toggleFeaturedProduct(product._id)}
									className={`action-btn p-1 rounded-full ${product.isFeatured ? 'featured-flag' : 'action-inactive'}`}
								>
									<Star className='h-5 w-5' style={{ color: product.isFeatured ? '#f59e0b' : 'currentColor' }} />
								</button>
							</td>
							<td className='px-6 py-4 whitespace-nowrap text-sm font-medium'>
								<button onClick={() => deleteProduct(product._id)} className='delete-btn p-1'>
									<Trash className='h-5 w-5' />
								</button>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</motion.div>
	);
};
export default ProductsList;