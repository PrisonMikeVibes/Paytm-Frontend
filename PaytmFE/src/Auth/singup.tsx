import axios from "axios";
import { useRef } from "react";
import {  useNavigate } from "react-router-dom";



export default function SignupForm() {
  const navigate = useNavigate();

  const firstnameRef = useRef('');
  const lastnameRef = useRef('');
  const emailRef = useRef('');
  const passwordRef = useRef('');

  const submitHandler = async ()=>{
        
    console.log("inside submit handler ");
    try{
    const res = await axios.post('http://localhost:3000/api/v1/user/signup',{
      //@ts-ignore
      username :emailRef.current?.value,
      //@ts-ignore
      password : passwordRef.current?.value,
      //@ts-ignore
      firstname : firstnameRef.current?.value,
      //@ts-ignore
      lastname:lastnameRef.current?.value
    })
   if (res.status === 201) {
      console.log(res.data.message); // "User created successfully"
      navigate("/signin"); // or router.push in Next.js
    }
  }catch(e){

    console.log("error  while signup request")
    return <div>ftt gya bhai singup me hi </div>
  }

  }



  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Create Account</h2>

        <div className="space-y-4">
          {/* First Name */}
          <div>
            <label className="block text-gray-600 mb-1">First Name</label>
            <input
          //@ts-ignore
            ref={firstnameRef}
              type="text"
              placeholder="Enter first name"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
            />
          </div>

          {/* Last Name */}
          <div>
            <label className="block text-gray-600 mb-1">Last Name</label>
            <input
              //@ts-ignore
            ref={lastnameRef}
              type="text"
              placeholder="Enter last name"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-600 mb-1">Email</label>
            <input
              type="email"
                //@ts-ignore
            ref={emailRef}
              placeholder="Enter email"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-600 mb-1">Password</label>
            <input
              type="password"
                //@ts-ignore
            ref={passwordRef}
              placeholder="Enter password"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
            />
          </div>

          {/* Button */}
          <button
           
            onClick={submitHandler}
            className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            Sign Up
          </button>
                          <p className=" text-m text-center mt-4 text-gray-700">
          already have an account?{" "}
          <a href="/" className="text-blue-600 hover:underline">
            Sign in
          </a>
        </p>
        </div>
      </div>
    </div>
  );
}
