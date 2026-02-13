import { useState } from "react";

function Login({ setLoggedIn, setPage }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // Basic email format validation
    if (!email.includes("@") || !email.includes(".")) {
      alert("Invalid email format");
      return;
    }

    // Retrieve saved user from localStorage
    const savedUser = JSON.parse(localStorage.getItem("userAccount"));

    if (!savedUser) {
      alert("No account found. Please register first.");
      return;
    }

    // Check credentials
    if (email !== savedUser.email || password !== savedUser.password) {
      alert("Incorrect email or password");
      return;
    }

    // Successful login
    alert("Login successful");
    setLoggedIn(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800">
      <div className="bg-white p-10 rounded-2xl shadow-xl w-[380px]">
        <h2 className="text-2xl font-bold text-center text-slate-800 mb-2">
          Insider Threat Detection
        </h2>
        <p className="text-sm text-center text-gray-500 mb-6">
          Secure Organizational Access
        </p>

        <input
          type="email"
          placeholder="Email Address"
          className="w-full border p-3 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-slate-700"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 rounded mb-6 focus:outline-none focus:ring-2 focus:ring-slate-700"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-slate-800 text-white py-3 rounded font-semibold hover:bg-slate-900 transition"
        >
          Login
        </button>

        <p
          className="text-sm text-blue-600 mt-4 text-center cursor-pointer hover:underline"
          onClick={() => setPage("register")}
        >
          Create a new account
        </p>
      </div>
    </div>
  );
}

export default Login;
