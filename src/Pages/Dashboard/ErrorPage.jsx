import { useNavigate } from "react-router-dom";

const ErrorPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex items-center justify-center bg-base-200 px-4">
            <div className="max-w-md text-center bg-base-100 p-8 rounded-2xl shadow-md">
                <h1 className="text-6xl font-extrabold text-amber-500">
                    404
                </h1>

                <h2 className="mt-4 text-2xl font-semibold text-base-content">
                    Page Not Found
                </h2>

                <p className="mt-2 text-sm text-base-content/70">
                    Sorry, the page you are looking for doesn’t exist or has been moved.
                </p>

                <button
                    onClick={() => navigate(-1)}
                    className="btn btn-primary mt-6 rounded-xl"
                >
                    Go Back
                </button>
            </div>
        </div>
    );
};

export default ErrorPage;
