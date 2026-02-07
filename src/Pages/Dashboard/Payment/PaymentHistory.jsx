import { useQuery } from "@tanstack/react-query";
import useAuth from "../../../hooks/useAuth";
import useAxios from "../../../hooks/useAxios";

const PaymentHistory = () => {
    const { user } = useAuth();
    const axiosSecure = useAxios();
    const { data: payments = [] } = useQuery({
        queryKey: ['payments', user.email],
        queryFn: async () => {
            const res = await axiosSecure.get(`/payments/${user?.email}`);
            return res.data;
        }
    })

    return (
        <div className="min-h-screen bg-base-200 px-4 py-10">
            <div className="mx-auto max-w-5xl bg-base-100 rounded-2xl shadow-md p-6">

                {/* Header */}
                <div className="mb-6">
                    <h2 className="text-2xl font-semibold">Payment History {payments.length}</h2>
                    <p className="text-sm text-base-content/70">
                        View all your previous transactions
                    </p>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="table w-full">
                        <thead>
                            <tr className="text-sm">
                                <th>Date</th>
                                <th>Transaction ID</th>
                                <th>Quantity</th>
                                <th>Amount</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {payments.map((payment) => (
                                <tr key={payment.id}>
                                    <td>{payment.date}</td>
                                    <td className="font-mono text-sm">
                                        {payment.transactionId}
                                    </td>
                                    <td>({payment.menuItemId.length})</td>
                                    <td className="font-semibold">
                                        ${payment.price}
                                    </td>
                                    <td>
                                        <span
                                            className={`badge ${payment.status === "Paid"
                                                ? "badge-success"
                                                : payment.status === "Pending"
                                                    ? "badge-warning"
                                                    : "badge-error"
                                                }`}
                                        >
                                            {payment.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {payments.length === 0 && (
                        <p className="text-center text-sm text-base-content/60 py-10">
                            No payment history found.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PaymentHistory;
