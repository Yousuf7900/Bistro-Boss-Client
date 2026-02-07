import { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { AuthContext } from "../../Providers/AuthProvider";
import Swal from 'sweetalert2'
import { FaShoppingCart } from "react-icons/fa";
import useCart from "../../hooks/useCart";
import useAdmin from "../../hooks/useAdmin";

const NavBar = () => {
    const { user, logOut } = useContext(AuthContext);
    const [cart] = useCart();
    const [isAdmin] = useAdmin();

    const signOut = () => {
        logOut()
            .then(() => {
                Swal.fire({
                    position: "top-end",
                    icon: "success",
                    title: "Logged out successfully",
                    showConfirmButton: false,
                    timer: 1500
                });
            })
            .catch(err => {
                console.error(err.message);
                Swal.fire({
                    icon: "error",
                    title: "Logout failed",
                    text: err.message,
                });
            });
    };


    const linkClass = ({ isActive }) =>
        `px-3 py-2 rounded-md text-sm font-medium transition ${isActive
            ? "text-white bg-white/15"
            : "text-white/80 hover:text-white hover:bg-white/10"
        }`;

    const navOptions = (
        <>
            <li>
                <NavLink className={linkClass} to="/">
                    Home
                </NavLink>
            </li>
            <li>
                <NavLink className={linkClass} to="/menu">
                    Menu
                </NavLink>
            </li>
            <li>
                <NavLink className={linkClass} to="/order">
                    Order Food
                </NavLink>
            </li>
            <li>
                <NavLink
                    to="/dashboard/cart"
                    className="relative flex h-10 w-10 items-center justify-center rounded-full text-white hover:bg-white/10"
                >
                    <FaShoppingCart className="text-lg" />

                    <span className="badge badge-sm badge-primary absolute -top-1 -right-1">
                        +{cart.length}
                    </span>
                </NavLink>
            </li>
            {
                user && isAdmin && <li><Link to={'/dashboard/admin-home'}>Dashboard</Link></li>
            }
            {
                user && !isAdmin && <li><Link to={'/dashboard/user-home'}>Dashboard</Link></li>
            }

        </>
    );

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-black/60 backdrop-blur-md border-b border-white/10">
            <div className="navbar max-w-7xl mx-auto px-4">

                {/* Left */}
                <div className="navbar-start">
                    <div className="dropdown lg:hidden">
                        <label tabIndex={0} className="btn btn-ghost">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5 text-white"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h8m-8 6h16"
                                />
                            </svg>
                        </label>

                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content mt-3 w-60 rounded-xl bg-black/90 p-3 shadow border border-white/10"
                        >
                            {navOptions}

                            <div className="mt-3">
                                {user ? (
                                    <button
                                        onClick={logOut}
                                        className="btn btn-sm btn-primary w-full"
                                    >
                                        Logout
                                    </button>
                                ) : (
                                    <div className="grid grid-cols-2 gap-2">
                                        <NavLink
                                            to="/login"
                                            className="btn btn-sm btn-outline text-white border-white/25 hover:bg-white hover:text-black"
                                        >
                                            Sign In
                                        </NavLink>
                                        <NavLink
                                            to="/register"
                                            className="btn btn-sm btn-primary"
                                        >
                                            Sign Up
                                        </NavLink>
                                    </div>
                                )}
                            </div>
                        </ul>
                    </div>

                    <NavLink
                        to="/"
                        className="btn btn-ghost text-xl font-semibold tracking-wide text-white"
                    >
                        Bistro Boss
                    </NavLink>
                </div>

                {/* Center */}
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal gap-2">
                        {navOptions}
                    </ul>
                </div>

                {/* Right */}
                <div className="navbar-end hidden lg:flex">
                    {user ? (
                        <button
                            onClick={signOut}
                            className="btn btn-sm btn-primary"
                        >
                            Logout
                        </button>
                    ) : (
                        <div className="flex items-center gap-2">
                            <NavLink
                                to="/login"
                                className="btn btn-sm btn-outline text-white border-white/25 hover:bg-white hover:text-black"
                            >
                                Sign In
                            </NavLink>
                            <NavLink
                                to="/register"
                                className="btn btn-sm btn-primary"
                            >
                                Sign Up
                            </NavLink>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default NavBar;
