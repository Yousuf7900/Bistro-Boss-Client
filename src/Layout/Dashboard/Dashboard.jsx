import { NavLink, Outlet } from "react-router";
import {
    FaShoppingCart,
    FaCalendarCheck,
    FaWallet,
    FaStar,
    FaBook,
    FaHome,
    FaUtensils,
    FaStore,
    FaEnvelope,
    FaUserShield,
    FaPlusCircle,
    FaTasks,
    FaClipboardList,
    FaUsers,
    FaUser,
} from "react-icons/fa";
import useCart from "../../hooks/useCart";
import useAuth from "../../hooks/useAuth";
import useAdmin from "../../hooks/useAdmin";

const Dashboard = () => {
    const [isAdmin] = useAdmin();

    const [cart] = useCart();
    const { logOut } = useAuth();

    const dashLink = ({ isActive }) =>
        `flex items-center gap-3 rounded-xl px-4 py-2 text-sm font-medium transition ${isActive
            ? "bg-amber-300 text-amber-950"
            : "text-amber-950/90 hover:bg-amber-200"
        }`;

    const siteLink = ({ isActive }) =>
        `flex items-center gap-3 rounded-xl px-4 py-2 text-sm font-medium transition ${isActive
            ? "bg-black/10 text-amber-950"
            : "text-amber-950/90 hover:bg-black/5"
        }`;

    return (
        <div className="min-h-screen flex bg-base-200">
            {/* Sidebar */}
            <aside className="w-72 shrink-0 bg-amber-100 border-r border-amber-200">
                <div className="p-6 border-b border-amber-200">
                    <h2 className="text-xl font-extrabold tracking-wide text-amber-950">
                        Bistro Boss
                    </h2>
                    <p className="mt-1 text-xs uppercase tracking-widest text-amber-900/60">
                        Restaurant Dashboard
                    </p>
                </div>

                <div className="px-4 pb-6">
                    {/* Dashboard menu */}
                    <ul className="space-y-2">
                        {isAdmin ? (
                            <>
                                <li>
                                    <NavLink className={dashLink} to="/dashboard/admin-home">
                                        <FaUserShield />
                                        Admin Home
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink className={dashLink} to="/dashboard/add-items">
                                        <FaPlusCircle />
                                        Add Items
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink className={dashLink} to="/dashboard/manage-items">
                                        <FaTasks />
                                        Manage Items
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink className={dashLink} to="/dashboard/manage-bookings">
                                        <FaClipboardList />
                                        Manage Bookings
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink className={dashLink} to="/dashboard/users">
                                        <FaUsers />
                                        All Users
                                    </NavLink>
                                </li>
                            </>
                        ) : (
                            <>
                                <li>
                                    <NavLink className={dashLink} to="/dashboard/user-home">
                                        <FaUser />
                                        User Home
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink className={dashLink} to="/dashboard/reservation">
                                        <FaCalendarCheck />
                                        Reservation
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink className={dashLink} to="/dashboard/payment-history">
                                        <FaWallet />
                                        Payment History
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink className={dashLink} to="/dashboard/cart">
                                        <FaShoppingCart />
                                        My Cart ({cart.length})
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink className={dashLink} to="/dashboard/add-review">
                                        <FaStar />
                                        Add Review
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink className={dashLink} to="/dashboard/my-booking">
                                        <FaBook />
                                        My Booking
                                    </NavLink>
                                </li>
                            </>
                        )}
                    </ul>

                    {/* Divider */}
                    <div className="my-5 h-px bg-amber-200" />

                    {/* Website menu */}
                    <ul className="space-y-2">
                        <li>
                            <NavLink className={siteLink} to="/">
                                <FaHome />
                                Home
                            </NavLink>
                        </li>
                        <li>
                            <NavLink className={siteLink} to="/menu">
                                <FaUtensils />
                                Menu
                            </NavLink>
                        </li>
                        <li>
                            <NavLink className={siteLink} to="/order">
                                <FaStore />
                                Shop
                            </NavLink>
                        </li>
                        <li>
                            <NavLink className={siteLink} to="/contact">
                                <FaEnvelope />
                                Contact
                            </NavLink>
                        </li>

                        <button
                            onClick={logOut}
                            className="mt-4 flex w-full items-center gap-3 rounded-xl px-4 py-2 text-sm font-medium text-red-700 transition hover:bg-red-100"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.5}
                                stroke="currentColor"
                                className="h-5 w-5"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6A2.25 2.25 0 005.25 5.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15"
                                />
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M18 12H9m0 0l3-3m-3 3l3 3"
                                />
                            </svg>
                            Log out
                        </button>
                    </ul>
                </div>
            </aside>

            {/* Content */}
            <main className="flex-1 p-6">
                <div className="rounded-2xl bg-base-100 p-6 shadow-sm border border-base-300 min-h-[calc(100vh-48px)]">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
