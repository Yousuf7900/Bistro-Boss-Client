import { FaEdit, FaTrashAlt } from "react-icons/fa";
import SectionTitle from "../../../components/SectionTitle/SectionTitle";
import useMenu from "../../../hooks/useMenu";
import Swal from "sweetalert2";
import useAxios from "../../../hooks/useAxios";

const ManageItems = () => {
    const axiosSecure = useAxios();
    const [menu, ,refetch] = useMenu();
    const handleDeleteItem = (item) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then(async (result) => {
            if (result.isConfirmed) {
                const res = await axiosSecure.delete(`/menu/${item._id}`);
                if (res.data.deletedCount > 0) {
                    refetch();
                    Swal.fire({
                        title: "Deleted!",
                        text: "Your file has been deleted.",
                        icon: "success"
                    });
                }
            }
        });
    }

    const handleUpdate = (item) => {

    }

    return (
        <div className="space-y-6">
            <SectionTitle heading="Manage Items" subHeading="Hurry Up" />

            <div className="rounded-2xl bg-base-100 p-6 shadow-sm border border-base-300">
                <div className="overflow-x-auto">
                    <table className="table table-zebra">
                        <thead>
                            <tr className="text-sm">
                                <th className="w-16">SL</th>
                                <th>Item Name</th>
                                <th className="text-center w-24">Edit</th>
                                <th className="text-center w-24">Delete</th>
                            </tr>
                        </thead>

                        <tbody>
                            {menu.map((item, index) => (
                                <tr key={item._id} className="hover">
                                    {/* SL */}
                                    <td className="font-medium">{index + 1}</td>

                                    {/* Name */}
                                    <td className="font-semibold text-base-content">
                                        {item.name}
                                    </td>

                                    {/* Edit */}
                                    <td className="text-center">
                                        <button
                                            onClick={() => handleUpdate(item)}
                                            className="btn btn-ghost btn-sm text-primary hover:bg-primary/10"
                                            title="Edit item"
                                        >
                                            <FaEdit />
                                        </button>
                                    </td>

                                    {/* Delete */}
                                    <td className="text-center">
                                        <button
                                            onClick={() => handleDeleteItem(item)}
                                            className="btn btn-ghost btn-sm text-error hover:bg-error/10"
                                            title="Delete item"
                                        >
                                            <FaTrashAlt />
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {menu.length === 0 && (
                                <tr>
                                    <td colSpan="4" className="py-12 text-center text-base-content/60">
                                        No items found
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

export default ManageItems;
