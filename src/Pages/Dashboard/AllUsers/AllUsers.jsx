import { useQuery } from "@tanstack/react-query";
import { FaTrashAlt, FaUserShield } from "react-icons/fa";
import useAxios from "../../../hooks/useAxios";
import Swal from "sweetalert2";

const AllUsers = () => {
    const axiosSecure = useAxios();

    const { data: users = [], refetch } = useQuery({
        queryKey: ["users"],
        queryFn: async () => {
            const res = await axiosSecure.get("/users");
            return res.data;
        },
    });

    const handleDeleteUser = (user) => {
        Swal.fire({
            title: "Delete user?",
            text: "This user will be permanently removed.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "Delete",
        }).then((result) => {
            if (result.isConfirmed) {
                axiosSecure.delete(`/users/${user._id}`).then((res) => {
                    if (res.data.deletedCount > 0) {
                        Swal.fire({
                            position: "top-end",
                            icon: "success",
                            title: "User deleted",
                            showConfirmButton: false,
                            timer: 1400,
                        });
                        refetch();
                    }
                });
            }
        });
    };

    const handleMakeAdmin = (user) => {
        Swal.fire({
            title: "Make admin?",
            text: "This user will gain admin privileges.",
            icon: "question",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "Make Admin",
        }).then((result) => {
            if (result.isConfirmed) {
                axiosSecure.patch(`/users/admin/${user._id}`).then((res) => {
                    if (res.data.modifiedCount > 0) {
                        Swal.fire({
                            position: "top-end",
                            icon: "success",
                            title: "Promoted to admin",
                            showConfirmButton: false,
                            timer: 1400,
                        });
                        refetch();
                    }
                });
            }
        });
    };

    return (
        <div className="space-y-5">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">All Users</h2>
                <span className="badge badge-outline">Total: {users.length}</span>
            </div>

            {/* Table */}
            <div className="rounded-2xl bg-base-100 border border-base-300 shadow-sm">
                <div className="overflow-x-auto">
                    <table className="table">
                        <thead>
                            <tr className="text-sm">
                                <th>SL</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th className="text-center">Role</th>
                                <th className="text-center">Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {users.map((user, index) => (
                                <tr key={user._id}>
                                    <td>{index + 1}</td>

                                    <td className="font-medium">{user.name || "N/A"}</td>

                                    <td className="text-sm text-base-content/70">{user.email}</td>

                                    <td className="text-center">
                                        <span
                                            className={`badge ${user.role === "admin" ? "badge-primary" : "badge-outline"
                                                }`}
                                        >
                                            {user.role || "user"}
                                        </span>
                                    </td>

                                    <td className="text-center">
                                        <div className="inline-flex items-center gap-2">
                                            {user.role === "admin" ? (
                                                <span className="badge badge-primary badge-outline">
                                                    Admin
                                                </span>
                                            ) : (
                                                <button
                                                    onClick={() => handleMakeAdmin(user)}
                                                    className="btn btn-ghost btn-sm text-primary hover:bg-primary/10"
                                                    title="Make Admin"
                                                >
                                                    <FaUserShield />
                                                </button>
                                            )}

                                            <button
                                                onClick={() => handleDeleteUser(user)}
                                                className="btn btn-ghost btn-sm text-error hover:bg-error/10"
                                                title="Delete User"
                                            >
                                                <FaTrashAlt />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {users.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="py-10 text-center text-base-content/60">
                                        No users found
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

export default AllUsers;
