import { useState, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const VerifyEmail = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email;
  const [code, setCode] = useState("");
  const inputsRef = useRef([]);

  const handleChange = (e, index) => {
    const value = e.target.value.replace(/[^0-9]/g, "");
    if (!value) return;

    const newCode =
      code.substring(0, index) + value + code.substring(index + 1);
    setCode(newCode);

    // 👉 move to next box automatically
    if (index < 5) {
      inputsRef.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      const newCode =
        code.substring(0, index) + "" + code.substring(index + 1);
      setCode(newCode);

      // 👉 move to previous box
      if (index > 0) {
        inputsRef.current[index - 1].focus();
      }
    }
  };

  const handleVerify = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/v1/user/verify-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code }),
      });

      const data = await res.json();
      alert(data.message);

      if (data.success) navigate("/login");
    } catch (error) {
      console.error(error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

        {/* Job Portal Name */}
        <h1 className="text-3xl font-bold text-indigo-600 text-center">
          Job Portal
        </h1>

        <h2 className="text-xl font-semibold text-gray-800 text-center mt-4">
          Verification Code
        </h2>

        <p className="text-sm text-gray-500 text-center mt-2">
          Enter the 6-digit verification code sent to your email
        </p>

        {/* 6 Auto-Focus Boxes */}
        <div className="flex justify-between mt-6 gap-2">
          {[...Array(6)].map((_, index) => (
            <input
              key={index}
              ref={(el) => (inputsRef.current[index] = el)}
              type="text"
              maxLength="1"
              value={code[index] || ""}
              onChange={(e) => handleChange(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="w-12 h-12 text-center text-xl font-semibold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          ))}
        </div>

        <button
          onClick={handleVerify}
          className="w-full mt-8 bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 transition"
        >
          Verify Code
        </button>
      </div>
    </div>
  );
};

export default VerifyEmail;
