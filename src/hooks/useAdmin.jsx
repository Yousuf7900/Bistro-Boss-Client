import { useQuery } from "@tanstack/react-query";
import useAuth from "./useAuth";
import useAxios from "./useAxios";

const useAdmin = () => {
    const { user, loading } = useAuth();
    const axiosSecure = useAxios();

    const {
        data: isAdmin = false,
        isPending: isAdminLoading,
    } = useQuery({
        queryKey: ["isAdmin", user?.email],
        enabled: !loading && !!user?.email, // ✅ wait until auth ready + email exists
        queryFn: async () => {
            const res = await axiosSecure.get(`/users/admin/${user.email}`);
            return res.data?.admin;
        },
    });

    // optional debug (remove later)
    // console.log({ isAdmin, isAdminLoading, isError, error });

    return [isAdmin, isAdminLoading];
};

export default useAdmin;
