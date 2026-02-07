import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useEffect, useState } from "react";
import useAuth from "../../../hooks/useAuth";
import useAxios from "../../../hooks/useAxios";
import useCart from "../../../hooks/useCart";
import Swal from "sweetalert2";

const CheckoutForm = () => {
    const [clientSecret, setClientSecret] = useState('');
    const [transactionId, setTransactionId] = useState('');
    const [error, setError] = useState('');
    const stripe = useStripe();
    const elements = useElements();
    const { user } = useAuth();
    const axiosSecure = useAxios();
    const [cart, refetch] = useCart();
    const totalPrice = cart.reduce((total, item) => total + item.price, 0);

    useEffect(() => {
        if (totalPrice > 0) {
            axiosSecure.post('/create-payment-intent', { price: totalPrice })
                .then(res => {
                    console.log(res.data.clientSecret);
                    setClientSecret(res.data.clientSecret);
                })
        }
    }, [axiosSecure, totalPrice])

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!stripe || !elements) return;

        const card = elements.getElement(CardElement);
        if (!card) return;

        const { error, paymentMethod } = await stripe.createPaymentMethod({
            type: "card",
            card,
        });

        if (error) {
            console.log("Payment error:", error.message);
            setError(error.message);
        } else {
            console.log("Payment method:", paymentMethod);
            setError('');
        }

        // confirm payment
        const { paymentIntent, error: confirmError } = await stripe.confirmCardPayment(clientSecret, {
            payment_method: {
                card: card,
                billing_details: {
                    email: user.email || 'anonymous',
                    name: user.name || 'anonymouse'
                }
            }
        });
        if (confirmError) {
            console.log('Confirm error', confirmError);
        }
        else {
            console.log(paymentIntent);
            if (paymentIntent.status === 'succeeded') {
                setTransactionId(paymentIntent.id);

                const payment = {
                    email: user.email,
                    price: totalPrice,
                    date: new Date(),
                    cartId: cart.map(item => item._id),
                    menuItemId: cart.map(item => item.menuId),
                    transactionId: paymentIntent.id,
                    status: 'pending'
                }
                const res = await axiosSecure.post('/payments', payment)
                console.log("Payment History: ", res.data);
                refetch();
            }
        }
    };

    return (
        <div className="mx-auto max-w-md rounded-3xl border border-base-300 bg-base-100 p-6 shadow-sm">
            {/* Header */}
            <div className="mb-5 text-center">
                <h3 className="text-xl font-semibold">Secure Payment</h3>
                <p className="text-sm text-base-content/70">
                    Pay safely with your card
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
                <div className="rounded-2xl border border-base-300 bg-base-200/40 p-4 focus-within:border-primary">
                    <CardElement
                        options={{
                            style: {
                                base: {
                                    fontSize: "16px",
                                    color: "#374151",
                                    fontFamily: "inherit",
                                    "::placeholder": { color: "#9ca3af" },
                                },
                                invalid: { color: "#dc2626" },
                            },
                        }}
                    />
                </div>

                {error && (
                    <div className="rounded-2xl border border-error/30 bg-error/10 px-4 py-3 text-sm text-error">
                        <div className="flex items-start gap-2">
                            <span>⚠️</span>
                            <p>{error}</p>
                        </div>
                    </div>
                )}

                <button
                    type="submit"
                    disabled={!stripe || !clientSecret}
                    className="btn btn-primary w-full rounded-2xl text-base font-medium disabled:opacity-50"
                >
                    Pay Now
                </button>

                <p className="text-center text-xs text-base-content/60">
                    🔒 Powered by Stripe · DingDong Secure Checkout
                </p>
            </form>

            {transactionId && (
                <div className="mt-6 rounded-3xl border border-success/30 bg-success/10 p-6 text-center">
                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-success/20 text-2xl">
                        ✓
                    </div>

                    <h4 className="text-lg font-semibold text-success">
                        Payment Successful
                    </h4>

                    <p className="mt-1 text-sm text-base-content/70">
                        Your payment has been completed successfully.
                    </p>

                    <div className="mt-4 space-y-2 rounded-2xl bg-base-100 p-4 text-left text-sm">
                        <div className="flex justify-between">
                            <span className="text-base-content/70">Transaction ID</span>
                            <span className="font-mono font-medium">
                                {transactionId}
                            </span>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-base-content/70">Amount</span>
                            <span className="font-medium">
                                ৳{totalPrice}
                            </span>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-base-content/70">Email</span>
                            <span className="font-medium">
                                {user?.email}
                            </span>
                        </div>
                    </div>

                    <p className="mt-4 text-xs text-base-content/60">
                        A confirmation has been sent to your email.
                    </p>
                </div>
            )}
        </div>
    );
};

export default CheckoutForm;
