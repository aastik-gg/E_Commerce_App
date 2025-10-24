import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useCartStore } from "../stores/useCartStore";

const GiftCouponCard = () => {
	const [userInputCode, setUserInputCode] = useState("");
	const { coupon, isCouponApplied, applyCoupon, getMyCoupon, removeCoupon } = useCartStore();

	useEffect(() => {
		getMyCoupon();
	}, [getMyCoupon]);

	useEffect(() => {
		if (coupon) setUserInputCode(coupon.code);
	}, [coupon]);

	const handleApplyCoupon = () => {
		if (!userInputCode) return;
		applyCoupon(userInputCode);
	};

	const handleRemoveCoupon = async () => {
		await removeCoupon();
		setUserInputCode("");
	};

	return (
		<motion.div
				className='space-y-4 rounded-xl panel border border-[rgba(255,255,255,0.03)] bg-[rgba(255,255,255,0.02)] p-4 shadow-[0_12px_40px_rgba(0,0,0,0.45)] sm:p-6'
				initial={{ opacity: 0, y: 18 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.45, delay: 0.18 }}
			>
			<div className='space-y-4'>
				<div>
					<label htmlFor='voucher' className='mb-2 block text-sm font-medium text-(--muted)'>
						Do you have a voucher or gift card?
					</label>
					<input
						type='text'
						id='voucher'
						className='block w-full rounded-lg border border-[rgba(255,255,255,0.04)] bg-[rgba(0,0,0,0.18)] p-2.5 text-sm text-(--text) placeholder-(--muted) focus:border-(--accent) focus:ring-[rgba(0,255,163,0.08)]'
						placeholder='Enter code here'
						value={userInputCode}
						onChange={(e) => setUserInputCode(e.target.value)}
						required
					/>
				</div>

				<motion.button
						type='button'
						className='flex w-full items-center justify-center rounded-lg bg-gradient-to-r from-[#00FFA3] to-[#00D9FF] px-5 py-2.5 text-sm font-semibold text-[#061826] shadow-[0_10px_30px_rgba(0,255,163,0.08)] hover:scale-105 transition-transform'
						whileHover={{ scale: 1.04 }}
						whileTap={{ scale: 0.96 }}
						onClick={handleApplyCoupon}
					>
						Apply Code
					</motion.button>
			</div>
			{isCouponApplied && coupon && (
				<div className='mt-4'>
					<h3 className='text-lg font-medium text-(--muted)'>Applied Coupon</h3>

					<p className='mt-2 text-sm text-(--muted)'>
						{coupon.code} - {coupon.discountPercentage}% off
					</p>

					<motion.button
						type='button'
						className='mt-2 flex w-full items-center justify-center rounded-lg bg-[rgba(255,72,66,0.12)] border border-[rgba(255,72,66,0.12)] px-5 py-2.5 text-sm font-medium text-(--accent) hover:brightness-105 transition'
						whileHover={{ scale: 1.03 }}
						whileTap={{ scale: 0.96 }}
						onClick={handleRemoveCoupon}
					>
						Remove Coupon
					</motion.button>
				</div>
			)}

			{coupon && (
				<div className='mt-4'>
					<h3 className='text-lg font-medium text-(--muted)'>Your Available Coupon:</h3>
					<p className='mt-2 text-sm text-(--muted)'>
						{coupon.code} - {coupon.discountPercentage}% off
					</p>
				</div>
			)}
		</motion.div>
	);
};
export default GiftCouponCard;