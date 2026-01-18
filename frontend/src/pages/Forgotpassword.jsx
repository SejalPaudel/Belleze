import { useEffect, useState } from "react";

export default function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [serverOtp, setServerOtp] = useState("");
  const [timer, setTimer] = useState(0);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  // OTP Timer
  useEffect(() => {
    if (timer === 0) return;
    const interval = setInterval(() => setTimer(t => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timer]);

  // Send OTP (Mock)
  const sendOtp = () => {
    if (!email) return setError("Email is required");
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    setServerOtp(otpCode);
    setTimer(120);
    setError("");
    setStep(2);
    console.log("OTP (Mock):", otpCode);
  };

  // Verify OTP
  const verifyOtp = () => {
    if (timer === 0) return setError("OTP expired");
    if (otp !== serverOtp) return setError("Invalid OTP");
    setError("");
    setStep(3);
  };

  // Reset Password
  const resetPassword = () => {
    if (!password || !confirmPassword)
      return setError("All fields are required");
    if (password !== confirmPassword)
      return setError("Passwords do not match");

    setError("");
    setStep(4);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow">
        <h2 className="text-2xl font-bold text-center mb-4">
          Forgot Password
        </h2>

        {error && (
          <p className="text-red-500 text-sm text-center mb-3">{error}</p>
        )}

        {/* Step 1 - Email */}
        {step === 1 && (
          <>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border p-2 rounded mb-4"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
            <button
              onClick={sendOtp}
              className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
            >
              Send OTP
            </button>
          </>
        )}

        {/* Step 2 - OTP */}
        {step === 2 && (
          <>
            <input
              type="text"
              placeholder="Enter 6-digit OTP"
              maxLength="6"
              className="w-full border p-2 rounded mb-2"
              value={otp}
              onChange={e => setOtp(e.target.value)}
            />
            <p className="text-sm text-gray-600 mb-4">
              OTP expires in {timer}s
            </p>
            <button
              onClick={verifyOtp}
              className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
            >
              Verify OTP
            </button>
          </>
        )}

        {/* Step 3 - Reset Password */}
        {step === 3 && (
          <>
            <input
              type="password"
              placeholder="New Password"
              className="w-full border p-2 rounded mb-3"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full border p-2 rounded mb-4"
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
            />
            <button
              onClick={resetPassword}
              className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700"
            >
              Reset Password
            </button>
          </>
        )}

        {/* Step 4 - Success */}
        {step === 4 && (
          <div className="text-center">
            <p className="text-green-600 font-semibold text-lg mb-2">
              Password Reset Successful 🎉
            </p>
            <p className="text-gray-600 text-sm">
              You can now log in with your new password.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

