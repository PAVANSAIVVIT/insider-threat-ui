import { useState } from "react";

function Register({ setPage }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    if (!email.includes("@") || !email.includes(".")) {
      alert("Invalid email format");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    const user = { email, password };
    localStorage.setItem("userAccount", JSON.stringify(user));

    alert("Account created successfully");
    setPage("login");
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow w-96">
        <h2 className="text-xl font-bold mb-4">Create Account</h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 border mb-3"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 border mb-4"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleRegister}
          className="bg-slate-800 text-white w-full py-2 rounded"
        >
          Register
        </button>

        <p
          className="text-sm text-blue-600 mt-3 cursor-pointer"
          onClick={() => setPage("login")}
        >
          Already have an account? Login
        </p>
      </div>
    </div>
  );
}

export default Register;
