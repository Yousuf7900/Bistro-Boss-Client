import { useContext, useEffect, useRef, useState } from 'react';
import { loadCaptchaEnginge, LoadCanvasTemplate, validateCaptcha } from 'react-simple-captcha';
import { AuthContext } from '../../Providers/AuthProvider';
import { Helmet } from 'react-helmet-async';
import { useLocation, useNavigate } from 'react-router-dom';
import useAxiosPublic from '../../hooks/useAxiosPublic';

const Login = () => {
    // const captchaRef = useRef();
    const [disabled, setDisabled] = useState(true);
    const { signInUser, handleGoogle } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const axiosPublic = useAxiosPublic();

    const from = location.state?.from?.pathname || '/';

    useEffect(() => {
        loadCaptchaEnginge(6);
    }, []);

    const handleValidateCaptcha = (e) => {
        // const captchaValue = captchaRef.current.value;
        const captchaValue = e.target.value;
        if (validateCaptcha(captchaValue)) {
            setDisabled(false);
        }
        else {
            setDisabled(true);
        }
    }

    const handleLogin = (e) => {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const pass = form.pass.value;
        console.log(email, pass);

        signInUser(email, pass)
            .then(res => {
                console.log(res.user);
                navigate(from);
            })
            .catch(err => {
                console.log(err.message);
            })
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
                <title>Bistro Boss | Login</title>
            </Helmet>
            <div className="w-full max-w-md rounded-3xl bg-base-100 p-8 shadow-xl">

                {/* Header */}
                <div className="mb-8 text-center">
                    <h2 className="text-3xl font-bold">Welcome Back</h2>
                    <p className="text-sm text-base-content/70 mt-1">
                        Please login to continue
                    </p>
                </div>

                {/* FORM */}
                <form onSubmit={handleLogin} className="space-y-4">

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium mb-1">Email</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="you@example.com"
                            className="input input-bordered w-full rounded-xl"
                            required
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm font-medium mb-1">Password</label>
                        <input
                            type="password"
                            name="pass"
                            placeholder="••••••••"
                            className="input input-bordered w-full rounded-xl"
                            required
                        />
                    </div>

                    {/* Captcha */}
                    <div className="rounded-xl border border-base-300 p-4">
                        <label className="block text-sm font-medium mb-2">Captcha</label>

                        <div className="flex justify-center mb-3">
                            <LoadCanvasTemplate />
                        </div>

                        <input
                            onBlur={handleValidateCaptcha}
                            type="text"
                            name="captcha"
                            className="input input-bordered w-full rounded-xl"
                            placeholder="Type captcha"
                            // ref={captchaRef}
                            required
                        />

                        <button
                            // onClick={handleValidateCaptcha}
                            type="button"
                            className="btn btn-sm btn-outline w-full mt-3 rounded-xl"
                        >
                            Validate Captcha
                        </button>
                    </div>

                    {/* Forgot */}
                    <div className="text-right">
                        <a href="#" className="text-sm text-primary hover:underline">
                            Forgot password?
                        </a>
                    </div>

                    {/* Login button */}
                    <button
                        disabled={disabled}
                        type="submit"
                        className="btn btn-primary w-full rounded-xl text-base"
                    >
                        Login
                    </button>
                </form>

                {/* Divider */}
                <div className="my-6 flex items-center gap-3">
                    <div className="h-px flex-1 bg-base-300"></div>
                    <span className="text-xs text-base-content/60 uppercase">
                        or continue with
                    </span>
                    <div className="h-px flex-1 bg-base-300"></div>
                </div>

                {/* Google login */}
                <button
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

                {/* Signup link */}
                <p className="text-center text-sm mt-6">
                    Don&apos;t have an account?{" "}
                    <a href="/register" className="text-primary font-semibold hover:underline">
                        Sign up
                    </a>
                </p>

            </div>
        </div>
    );
};

export default Login;
