
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please fill in all fields");
      return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address");
      return;
    }

    // Password validation
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message);
        return;
      }

      navigate("/dashboard");

    } catch (err) {
      setError("Unable to connect to the server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-[#1c1a2e] p-8 rounded-2xl shadow-xl border border-purple-900/40">

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-purple-400">
            Nova<span className="text-white">Login</span>
          </h1>

          <p className="text-gray-400 mt-2">
            Welcome back! Please login to your account.
          </p>
        </div>

        <form onSubmit={handleLogin}>

          {/* Email */}
          <div className="mb-5">
            <label className="block text-gray-300 mb-2">
              Email Address
            </label>

            <input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 rounded-lg bg-[#29263d] text-white border border-gray-700 focus:outline-none focus:border-purple-500"/>
          </div>

          {/* Password */}
          <div className="mb-5">
            <label className="block text-gray-300 mb-2">
              Password
            </label>

            <input type="password" placeholder="Enter your password" value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 rounded-lg bg-[#29263d] text-white border border-gray-700 focus:outline-none focus:border-purple-500"/>
          </div>

          {error && (
            <p className="text-red-400 text-sm mb-4">
              {error}
            </p>
          )}

          <button type="submit" disabled={loading} className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-60 text-white font-semibold py-3 rounded-lg transition duration-300">
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-center text-gray-500 text-sm mt-6">
          Secure access to your account
        </p>

      </div>
    </div>
  );
}

export default Login;
