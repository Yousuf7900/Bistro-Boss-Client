import { FaTrashAlt } from "react-icons/fa";
import useCart from "../../../hooks/useCart";
import Swal from "sweetalert2";
import useAxios from "../../../hooks/useAxios";
import { Link } from "react-router";

const Cart = () => {
    const [cart, refetch] = useCart();
    const axiosSecure = useAxios();
    const totalPrice = cart.reduce((total, item) => total + item.price, 0);
    const handleDelete = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                axiosSecure.delete(`/carts/${id}`)
                    .then(res => {
                        if (res.data.deletedCount > 0) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your file has been deleted.",
                                icon: "success"
                            });
                            refetch();
                        }
                    })
            }
        });
    }

    return (
        <div className="space-y-6">
            {/* Top summary */}
            <div className="flex flex-col gap-4 rounded-2xl bg-amber-100 p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-8">
                    <div>
                        <p className="text-xs uppercase tracking-wide text-amber-900/70">
                            Total Items
                        </p>
                        <h1 className="text-2xl font-bold text-amber-950">
                            {cart.length}
                        </h1>
                    </div>

                    <div>
                        <p className="text-xs uppercase tracking-wide text-amber-900/70">
                            Total Price
                        </p>
                        <h1 className="text-2xl font-bold text-amber-950">
                            ${totalPrice.toFixed(2)}
                        </h1>
                    </div>
                </div>
                {cart.length ? <Link to={'/dashboard/payment'}>
                    <button className="btn btn-primary rounded-xl px-8">
                        Pay Now
                    </button>
                </Link> : <button disabled className="btn btn-primary rounded-xl px-8">
                    Pay Now
                </button>}

            </div>

            {/* Cart table */}
            <div className="rounded-2xl bg-base-100 p-6 shadow-sm border border-base-300">
                <div className="overflow-x-auto">
                    <table className="table">
                        <thead>
                            <tr className="text-sm">
                                <th>#</th>
                                <th>Item</th>
                                <th>Qty</th>
                                <th>Price</th>
                                <th className="text-center">Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {cart.map((item, index) => (
                                <tr key={item._id}>
                                    {/* Index */}
                                    <td className="font-medium">
                                        {index + 1}
                                    </td>

                                    {/* Item */}
                                    <td>
                                        <div className="flex items-center gap-3">
                                            <div className="avatar">
                                                <div className="mask mask-squircle h-12 w-12">
                                                    <img
                                                        src={item.image}
                                                        alt={item.name}
                                                    />
                                                </div>
                                            </div>
                                            <span className="font-semibold">
                                                {item.name}
                                            </span>
                                        </div>
                                    </td>

                                    {/* Quantity (dummy) */}
                                    <td>
                                        <span className="badge badge-outline">
                                            1
                                        </span>
                                    </td>

                                    {/* Price */}
                                    <td className="font-medium">
                                        ${item.price}
                                    </td>

                                    {/* Action */}
                                    <td className="text-center">
                                        <button onClick={() => handleDelete(item._id)} className="btn btn-ghost btn-sm text-error">
                                            <FaTrashAlt />
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {cart.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="text-center py-8 text-base-content/60">
                                        Your cart is empty
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Cart;
