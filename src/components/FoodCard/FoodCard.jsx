
import Swal from "sweetalert2";
import useAuth from "../../hooks/useAuth";
import { useLocation, useNavigate } from "react-router";
import useAxios from "../../hooks/useAxios";
import useCart from "../../hooks/useCart";

const FoodCard = ({ item }) => {
    const { name, price, image, recipe, _id } = item;
    const { user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const axiosSecure = useAxios();
    const [, refetch] = useCart();

    const handleAddCart = () => {
        if (user && user.email) {

            const cartItem = {
                menuId: _id,
                email: user.email,
                name,
                image,
                price
            }
            axiosSecure.post("/carts", cartItem)
                .then(res => {
                    if (res.data.insertedId) {
                        Swal.fire({
                            position: "top-end",
                            icon: "success",
                            title: "Added to cart",
                            text: "The item has been added to your cart successfully.",
                            showConfirmButton: false,
                            timer: 1500
                        });
                        refetch();
                    }
                });

        }
        else {
            Swal.fire({
                title: "Login required",
                text: "Please login to add items to your cart.",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "Go to Login",
                cancelButtonText: "Cancel",
            }).then(res => {
                if (res.isConfirmed) {
                    navigate('/login', { state: { from: location } });
                }
            })
        }

    }

    return (
        <div className="card bg-base-100 shadow-md hover:shadow-lg transition rounded-none">

            {/* Image */}
            <figure className="relative">
                <img
                    src={image}
                    alt={name}
                    className="w-full h-56 object-cover"
                />
                <p className="absolute top-4 right-4 bg-black text-white px-3 py-1 text-sm">
                    ${price}
                </p>
            </figure>

            {/* Body */}
            <div className="card-body text-center">
                <h2 className="text-xl font-semibold uppercase">
                    {name}
                </h2>

                <p className="text-sm text-base-content/70">
                    {recipe}
                </p>

                <div className="card-actions justify-center mt-4">
                    <button onClick={handleAddCart} className="btn btn-outline border-b-4 border-yellow-600 text-yellow-600 hover:bg-yellow-600 hover:text-white">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FoodCard;
