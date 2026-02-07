import { useContext } from "react";
import { useForm } from "react-hook-form";
import { Helmet } from "react-helmet-async";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../../Providers/AuthProvider";
import useAxiosPublic from "../../hooks/useAxiosPublic";
import Swal from "sweetalert2";

const Register = () => {
    const axiosPublic = useAxiosPublic();
    const { createUser, handleGoogle, updateProfileInfo } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || '/';

    const {
        register,
        reset,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = (data) => {
        console.log(data);

        createUser(data.email, data.password)
            .then((result) => {
                console.log(result.user);
                updateProfileInfo(data.name, data.photoURL)
                    .then(() => {
                        const userInfo = {
                            name: data.name,
                            email: data.email,
                        }
                        axiosPublic.post('/users', userInfo)
                            .then(res => {
                                if (res.data.insertedId) {
                                    reset();
                                    Swal.fire({
                                        position: "top-end",
                                        icon: "success",
                                        title: "Account created successfully",
                                        text: "Welcome to Bistro Boss 🎉",
                                        showConfirmButton: false,
                                        timer: 1800,
                                    });
                                    navigate('/');
                                }
                            })
                    })
                    .catch(err => {
                        console.log(err.message)
                    })
            })
            .catch((err) => {
                console.log(err.message);
            });
    };

    const handleGoogleButton = () => {
        handleGoogle()
            .then(res => {
                navigate(from);
                const userInfo = {
                    email: res.user.email,
                    name: res.user.displayName
                }
                axiosPublic.post('/users', userInfo)
                    .then(res => {
                        console.log(res.data)
                    })
            })
            .catch(err => {
                console.log(err.message)
            })
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-base-200 to-base-300 px-4">
            <Helmet>
                <title>Bistro Boss | Register</title>
            </Helmet>

            <div className="w-full max-w-md rounded-3xl bg-base-100 p-8 shadow-xl">
                {/* Header */}
                <div className="mb-8 text-center">
                    <h2 className="text-3xl font-bold">Create Account</h2>
                    <p className="mt-1 text-sm text-base-content/70">
                        Join us and start your journey
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    {/* Name */}
                    <div>
                        <label className="block text-sm font-medium mb-1">Full Name</label>
                        <input
                            type="text"
                            placeholder="John Doe"
                            className="input input-bordered w-full rounded-xl"
                            {...register("name", { required: true })}
                            required
                        />
                        {errors.name && (
                            <p className="mt-1 text-xs text-error">This field is required</p>
                        )}
                    </div>

                    {/* Photo URL */}
                    <div>
                        <label className="block text-sm font-medium mb-1">Photo Url</label>
                        <input
                            type="text"
                            placeholder="photo url"
                            className="input input-bordered w-full rounded-xl"
                            {...register("photoURL", { required: true })}
                            required
                        />
                        {errors.photoURL && (
                            <p className="mt-1 text-xs text-error">This field is required</p>
                        )}
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium mb-1">Email</label>
                        <input
                            type="email"
                            placeholder="you@example.com"
                            className="input input-bordered w-full rounded-xl"
                            {...register("email", { required: true })}
                            required
                        />
                        {errors.email && (
                            <p className="mt-1 text-xs text-error">Email is required</p>
                        )}
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm font-medium mb-1">Password</label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            className="input input-bordered w-full rounded-xl"
                            {...register("password", {
                                required: "Password is required",
                                minLength: {
                                    value: 6,
                                    message: "Password must be at least 6 characters",
                                },
                                maxLength: {
                                    value: 20,
                                    message: "Password must be at most 20 characters",
                                },
                                pattern: {
                                    value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,20}$/,
                                    message: "Must include uppercase, lowercase, and a number",
                                },
                            })}
                            required
                        />
                        {errors.password && (
                            <p className="mt-1 text-xs text-error">{errors.password.message}</p>
                        )}
                    </div>

                    <button type="submit" className="btn btn-primary w-full rounded-xl text-base">
                        Sign Up
                    </button>
                </form>

                {/* Divider */}
                <div className="my-6 flex items-center gap-3">
                    <div className="h-px flex-1 bg-base-300" />
                    <span className="text-xs text-base-content/60 uppercase">
                        or sign up with
                    </span>
                    <div className="h-px flex-1 bg-base-300" />
                </div>

                {/* Google */}
                <button
                    type="button"
                    onClick={handleGoogleButton}
                    className="btn btn-outline w-full rounded-xl flex items-center gap-2"
                >
                    <img
                        src="https://www.svgrepo.com/show/475656/google-color.svg"
                        alt="google"
                        className="w-5 h-5"
                    />
                    Continue with Google
                </button>

                {/* Login link */}
                <p className="text-center text-sm mt-6">
                    Already have an account?{" "}
                    <Link to="/login" className="text-primary font-semibold hover:underline">
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
