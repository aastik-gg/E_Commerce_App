import { ArrowRight, CheckCircle, HandHeart } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCartStore } from "../stores/useCartStore";
import axios from "../lib/axios";
import Confetti from "react-confetti";

const PurchaseSuccessPage = () => {
    const [isProcessing, setIsProcessing] = useState(true);
    const { clearCart } = useCartStore();
    const [error, setError] = useState(null);

    useEffect(() => {
     const handleCheckoutSuccess = async (sessionId) => {
         try {
             await axios.post("/payments/checkout-success", {
                 sessionId,
             });
             clearCart();
         } catch (error) {
             console.log(error);
         } finally {
             setIsProcessing(false);
         }
     };

     const sessionId = new URLSearchParams(window.location.search).get("session_id");
     if (sessionId) {
         handleCheckoutSuccess(sessionId);
     } else {
         setIsProcessing(false);
         setError("No session ID found in the URL");
     }
    }, [clearCart]);

    if (isProcessing) return "Processing...";

    if (error) return `Error: ${error}`;

    return (
        <div className='min-h-screen flex items-center justify-center px-4 bg-(--bg)'>
            <Confetti
                width={typeof window !== 'undefined' ? window.innerWidth : 1200}
                height={typeof window !== 'undefined' ? window.innerHeight : 800}
                gravity={0.1}
                style={{ zIndex: 99 }}
                numberOfPieces={600}
                recycle={false}
            />

            <div className='max-w-md w-full panel rounded-2xl shadow-2xl overflow-hidden relative z-10'>
                <div className='p-6 sm:p-8'>
                    <div className='flex justify-center'>
                        <CheckCircle className='text-(--accent) w-16 h-16 mb-4 drop-shadow-[0_6px_18px_rgba(0,255,163,0.12)]' />
                    </div>
                    <h1 className='text-2xl sm:text-3xl font-extrabold text-center accent-gradient mb-2'>
                        Purchase Successful!
                    </h1>

                    <p className='text-(--muted) text-center mb-2'>
                        Thank you for your order. {"We're"} processing it now.
                    </p>
                    <p className='text-(--accent) text-center text-sm mb-6'>
                        Check your email for order details and updates.
                    </p>
                    <div className='bg-[rgba(255,255,255,0.02)] rounded-xl p-4 mb-6 border border-[rgba(255,255,255,0.03)]'>
                        <div className='flex items-center justify-between mb-2'>
                            <span className='text-sm text-(--muted)'>Order number</span>
                            <span className='text-sm font-semibold text-(--accent)'>#12345</span>
                        </div>
                        <div className='flex items-center justify-between'>
                            <span className='text-sm text-(--muted)'>Estimated delivery</span>
                            <span className='text-sm font-semibold text-(--accent)'>3-5 business days</span>
                        </div>
                    </div>

                    <div className='space-y-4'>
                        <button
                            className='w-full bg-gradient-to-r from-[#00FFA3] to-[#00D9FF] text-[#061826] font-semibold py-2 px-4 rounded-lg transition-transform transform-gpu hover:scale-105 shadow-lg flex items-center justify-center'
                        >
                            <HandHeart className='mr-2' size={18} />
                            Thanks for trusting us!
                        </button>
                        <Link
                            to={'/'}
                            className='w-full border border-[rgba(255,255,255,0.04)] bg-transparent text-(--accent) font-semibold py-2 px-4 rounded-lg transition-colors hover:bg-[rgba(0,255,163,0.04)] flex items-center justify-center'
                        >
                            Continue Shopping
                            <ArrowRight className='ml-2' size={18} />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default PurchaseSuccessPage;
