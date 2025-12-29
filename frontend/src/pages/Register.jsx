import React, { useState } from "react";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();
    console.log({ name, email, password });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-5xl h-[600px] bg-white rounded-3xl shadow-xl overflow-hidden flex">

        <div className="hidden md:flex w-1/2 bg-gradient-to-br from-neutral-900 to-neutral-800 text-white p-10 flex-col justify-between">
          <p className="text-sm opacity-70">
            Global beauty solutions made simple.
          </p>

          <h1 className="text-4xl font-semibold leading-tight">
            Manage <br /> your beauty
          </h1>

          <img
            src="/src/assets/bg.jpg"
            alt="Beauty App"
            className="rounded-xl shadow-lg w-52"
          />
        </div>

        <div className="w-full md:w-1/2 p-10 flex flex-col justify-center">
          <h2 className="text-3xl font-semibold mb-6">Sign Up</h2>

          <form onSubmit={handleRegister} className="space-y-4">
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-full border focus:outline-none focus:ring-2 focus:ring-pink-400"
              required
            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-full border focus:outline-none focus:ring-2 focus:ring-pink-400"
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-full border focus:outline-none focus:ring-2 focus:ring-pink-400"
              required
            />

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 text-white font-medium hover:opacity-90 transition"
            >
              Create Account
            </button>
          </form>

          <p className="text-sm text-gray-500 mt-6">
            Already have an account?{" "}
            <a href="/login" className="text-pink-500 cursor-pointer">
              Sign In
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
