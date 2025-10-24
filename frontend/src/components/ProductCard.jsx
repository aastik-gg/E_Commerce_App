import toast from "react-hot-toast";
import { ShoppingCart } from "lucide-react";
import { useUserStore } from "../stores/useUserStore";
import { useCartStore } from "../stores/useCartStore";

const ProductCard = ({ product }) => {
	const { user } = useUserStore();
	const { addToCart } = useCartStore();
	const handleAddToCart = () => {
		if (!user) {
			toast.error("Please login to add products to cart", { id: "login" });
			return;
		} else {
			// add to cart
			addToCart(product);
		}
	};

	return (
		<div className='w-full relative flex flex-col overflow-hidden rounded-xl panel transition-transform transform hover:-translate-y-1 hover:shadow-2xl'>
			<div className='relative w-full h-60 overflow-hidden rounded-t-xl'>
				<img className='object-cover w-full h-full' src={product.image} alt='product image' />
				<div className='absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent' />
			</div>

			<div className='mt-4 px-5 pb-5'>
				<h5 className='text-lg font-semibold tracking-tight text-(--text) line-clamp-2'>{product.name}</h5>

				<div className='mt-3 mb-5 flex items-center justify-between'>
					<p>
						<span className='text-2xl font-extrabold text-(--accent)'>${product.price}</span>
						{product.originalPrice && (
							<span className='ml-3 text-sm line-through text-(--muted)'>${product.originalPrice}</span>
						)}
					</p>
				</div>

				<button
					className='group relative overflow-hidden inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold bg-gradient-to-r from-[#00FFA3] to-[#00D9FF] text-[#061826] hover:scale-105 hover:shadow-2xl active:scale-95 transform-gpu transition duration-150 ease-out focus:outline-none focus:ring-4 focus:ring-[#00FFA3]/30 w-full'
					onClick={handleAddToCart}
				>
					<ShoppingCart size={18} className='mr-2 opacity-95 transition-transform duration-150 group-hover:translate-x-1' />
					<span className='select-none'>Add to cart</span>
				</button>
			</div>
		</div>
	);
};
export default ProductCard;