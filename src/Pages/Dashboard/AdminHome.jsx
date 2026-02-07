import useAuth from "../../hooks/useAuth";

const AdminHome = () => {
    const { user } = useAuth();

    return (
        <div className="min-h-[60vh] flex items-center justify-center px-4">
            <div className="w-full max-w-xl rounded-2xl bg-base-100 p-8 shadow-md border border-base-300">
                <h2 className="text-2xl font-semibold text-base-content">
                    Welcome back, {user?.displayName}
                </h2>
                <p className="mt-2 text-sm text-base-content/70">
                    You have full access to manage users, content, and system settings.
                </p>

                <div className="mt-6 flex gap-3">
                    <span className="badge badge-primary">Admin</span>
                    <span className="badge badge-outline">Dashboard</span>
                </div>
            </div>
        </div>
    );
};

export default AdminHome;
