import axios from "axios";
import { useRef } from "react";
import {  useNavigate } from "react-router-dom";

export default function SigninForm() {

    const navigate = useNavigate();
 
    const emailRef = useRef('');
    const passwordRef = useRef('');

  const submitHandler = async () => {
  try {
    const res = await axios.post("http://localhost:3000/api/v1/user/signin", {
      //@ts-ignore
      username: emailRef.current?.value,
      //@ts-ignore
      password: passwordRef.current?.value,
    });

    if (res.status === 200) {
      const token = res.data.token;
      localStorage.setItem("token", token); // fixed key
      navigate("/dashboard");
    }
   
  } catch (err) {
    console.error("Login failed", err);
    alert("Invalid credentials");
  }
};




  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Sign In</h2>

        <div className="space-y-4">
          {/* Email */}
          <div>
            <label className="block text-gray-600 mb-1">Email</label>
            <input
              type="email"
              placeholder="Enter email"
              //@ts-ignore
              ref={emailRef}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-600 mb-1">Password</label>
            <input
              type="password"
              placeholder="Enter password"
              //@ts-ignore
              ref={passwordRef}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
            />
          </div>

          {/* Button */}
          <button
             onClick={submitHandler}

            className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            Sign In
          </button>
                  <p className="text-m text-center mt-4">
          Don't have an account?{" "}
          <a href="/signup" className="text-blue-600 hover:underline">
            Sign up
          </a>
        </p>

        </div>
      </div>
    </div>
  );
}
