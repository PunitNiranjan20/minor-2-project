import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import Loader from "../components/Loader.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const OauthSuccessPage = () => {
  const { loginWithToken, user } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const handledRef = useRef(false);

  useEffect(() => {
    if (handledRef.current) return;
    handledRef.current = true;

    const run = async () => {
      if (user) {
        navigate("/", { replace: true });
        return;
      }

      const params = new URLSearchParams(window.location.search);
      const hashParams = new URLSearchParams(window.location.hash.replace("#", ""));
      const token = params.get("token") || hashParams.get("token");

      if (!token) {
        const storedToken = localStorage.getItem("confession_token");
        if (storedToken) {
          navigate("/", { replace: true });
          return;
        }
        const message = "Google login token is missing. Try login again.";
        setError(message);
        return;
      }

      try {
        await loginWithToken(token);
        navigate("/", { replace: true });
      } catch (_error) {
        const message = "Google login failed while creating session.";
        setError(message);
        toast.error(message);
      }
    };

    run();
  }, [loginWithToken, navigate, user]);

  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-mesh px-4">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
          <h1 className="text-xl font-bold text-slate-900">Google login error</h1>
          <p className="mt-2 text-sm text-slate-600">{error}</p>
          <Link
            to="/login"
            className="mt-4 inline-block rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-600"
          >
            Back to Login
          </Link>
        </div>
      </main>
    );
  }

  return <Loader fullScreen text="Completing Google login..." />;
};

export default OauthSuccessPage;
