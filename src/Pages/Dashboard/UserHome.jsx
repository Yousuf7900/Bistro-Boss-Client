import useAuth from "../../hooks/useAuth";

const UserHome = () => {
    const { user } = useAuth();

    return (
        <div className="min-h-[60vh] flex items-center justify-center px-4">
            <div className="w-full max-w-xl rounded-2xl bg-base-100 p-8 shadow-md border border-base-300">
                <h2 className="text-2xl font-semibold text-base-content">
                    Welcome back, {user?.displayName}
                </h2>
                <p className="mt-2 text-sm text-base-content/70">
                    Access your activities, payments, and profile information here.
                </p>

                <div className="mt-6 flex gap-3">
                    <span className="badge badge-success">User</span>
                    <span className="badge badge-outline">Dashboard</span>
                </div>
            </div>
        </div>
    );
};

export default UserHome;
