import { motion } from "framer-motion";
import { useCartStore } from "../stores/useCartStore";
import { Link } from "react-router-dom";
import { MoveRight } from "lucide-react";
import { loadStripe } from "@stripe/stripe-js";
import axios from "../lib/axios";

const stripePromise = loadStripe(
	"pk_test_51SLUa9FfbA4Jwic3S29Q84Gfiiz7wKaL5uX6wPNUZzxUcdo4Ke7LlNVnmKH6hpShfu3OwX3XSDA8b3K5tbYLC6AZ00WQAblKWP"
);

const OrderSummary = () => {
	const { total, subtotal, coupon, isCouponApplied, cart } = useCartStore();

	const savings = subtotal - total;
	const formattedSubtotal = subtotal.toFixed(2);
	const formattedTotal = total.toFixed(2);
	const formattedSavings = savings.toFixed(2);

const handlePayment = async () => {
  try {
    const res = await axios.post('/payments/create-checkout-session', {
      products: cart,
      couponCode: coupon ? coupon.code : null,
    });

    const { url } = res.data;
    if (url) {
      window.location.href = url;
    } else {
      console.error('No checkout url returned', res.data);
    }
  } catch (err) {
    console.error('Checkout error', err);
    toast.error('Unable to start checkout. Please try again.');
  }
};

	return (
		<motion.div
			className='space-y-4 rounded-2xl panel p-5 shadow-xl'
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.5 }}
		>
			<p className='text-lg font-extrabold accent-gradient'>Order summary</p>

			<div className='space-y-4'>
				<div className='space-y-3'>
					<dl className='flex items-center justify-between gap-4'>
						<dt className='text-sm font-normal text-(--muted)'>Original price</dt>
						<dd className='text-sm font-medium text-(--text)'>${formattedSubtotal}</dd>
					</dl>

					{savings > 0 && (
						<dl className='flex items-center justify-between gap-4'>
							<dt className='text-sm font-normal text-(--muted)'>Savings</dt>
							<dd className='text-sm font-medium text-(--accent)'>-${formattedSavings}</dd>
						</dl>
					)}

					{coupon && isCouponApplied && (
						<dl className='flex items-center justify-between gap-4'>
							<dt className='text-sm font-normal text-(--muted)'>Coupon ({coupon.code})</dt>
							<dd className='text-sm font-medium text-(--accent)'>-{coupon.discountPercentage}%</dd>
						</dl>
					)}

					<dl className='flex items-center justify-between gap-4 border-t border-[rgba(255,255,255,0.06)] pt-3'>
						<dt className='text-base font-bold text-(--text)'>Total</dt>
						<dd className='text-base font-bold text-(--accent)'>${formattedTotal}</dd>
					</dl>
				</div>

				<motion.button
					className='flex w-full items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold bg-gradient-to-r from-[#00FFA3] to-[#00D9FF] text-[#061826] hover:brightness-105 focus:outline-none focus:ring-4 focus:ring-[#00FFA3]/30'
					whileHover={{ scale: 1.03 }}
					whileTap={{ scale: 0.98 }}
					onClick={handlePayment}
				>
					Proceed to Checkout
				</motion.button>

				<div className='flex items-center justify-center gap-2'>
					<span className='text-sm font-normal text-(--muted)'>or</span>
					<Link
						to='/'
						className='inline-flex items-center gap-2 text-sm font-medium text-(--accent) underline hover:no-underline'
					>
						Continue Shopping
						<MoveRight size={16} />
					</Link>
				</div>
			</div>
		</motion.div>
	);
};
export default OrderSummary;