import { XCircle, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const PurchaseCancelPage = () => {
	const [error, setError] = useState(null);

	useEffect(() => {
		
		const sessionId = new URLSearchParams(window.location.search).get("session_id");
		if (!sessionId) {
			setError("No session ID provided. This page should be shown only after a checkout redirect.");
		}
	}, []);

	if (error) {
		return (
			<div className='min-h-screen flex items-center justify-center px-4 bg-(--bg)'>
				<motion.div
					initial={{ opacity: 0, y: 12 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.35 }}
					className='max-w-md w-full panel rounded-2xl shadow-2xl overflow-hidden relative z-10 border border-[rgba(255,255,255,0.04)]'
				>
					<div className='p-6 sm:p-8'>
						<div className='flex justify-center'>
							<XCircle className='text-red-400 w-16 h-16 mb-4' />
						</div>
						<h2 className='text-lg font-semibold text-center text-(--muted) mb-2'>
							Unable to show cancellation details
						</h2>
						<p className='text-(--muted) text-center mb-4'>{error}</p>
						<div className='flex justify-center'>
							<Link to='/' className='text-(--accent) font-semibold underline'>Return to shop</Link>
						</div>
					</div>
				</motion.div>
			</div>
		);
	}

	return (
		<div className='min-h-screen flex items-center justify-center px-4 bg-(--bg)'>
			<motion.div
				initial={{ opacity: 0, y: 18 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.45 }}
				className='max-w-md w-full panel rounded-2xl shadow-2xl overflow-hidden relative z-10 border border-[rgba(255,255,255,0.04)]'
			>
				<div className='p-6 sm:p-8'>
					<div className='flex justify-center'>
						<XCircle className='text-red-400 w-16 h-16 mb-4 drop-shadow-[0_8px_30px_rgba(255,72,66,0.14)]' />
					</div>
					<h1 className='text-2xl sm:text-3xl font-extrabold text-center accent-gradient mb-2'>
						Purchase Cancelled
					</h1>
					<p className='text-(--muted) text-center mb-6'>
						Your order has been cancelled. No charges have been made.
					</p>
					<div className='bg-[rgba(255,255,255,0.02)] rounded-xl p-4 mb-6 border border-[rgba(255,255,255,0.03)]'>
						<p className='text-sm text-(--muted) text-center'>
							If you encountered any issues during the checkout process, please don&apos;t hesitate to
							contact our support team.
						</p>
					</div>
					<div className='space-y-4'>
						<Link
							to={'/'}
							className='w-full bg-transparent border border-[rgba(0,255,163,0.06)] text-(--accent) font-semibold py-2 px-4 rounded-lg transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_8px_30px_rgba(0,255,163,0.08)] flex items-center justify-center'
						>
							<ArrowLeft className='mr-2' size={18} />
							Return to Shop
						</Link>
					</div>
				</div>
			</motion.div>
		</div>
	);
};

export default PurchaseCancelPage;