import React, { useState } from "react";
import { Link } from "react-router-dom";
import NotesApp from "../notesapp/NotesApp";
const Signup = () => {
  const[fname,setFname] = useState('');
  const[username,setUsername]=useState();
  const[phone,setPhone]=useState();
  const[email,setEmail] = useState();
  const[password,setPassword]=useState();
  const DUMMY_API_URL = 'http://localhost:3004/users';

  const handleSignup = async (e) => {
    e.preventDefault();
    if (!fname || !email || !username || !phone || !password) {
      alert("Please fill all fields.");
      return;
    }

    const newUser = {
      fname,
      email,
      username,
      phone,
      password
    };

    try {
      const response = await fetch(DUMMY_API_URL, {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser)
      });

      if (response.ok) {
        alert("Signup successfully");
        setFname('');
        setEmail('');
        setUsername('');
        setPhone('');
        setPassword('');
      } else {
        alert("Signup failed");
      }

    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong");
    }
  };

  return (
    <>
    <div className="min-h-screen flex items-center justify-center bg-animated p-4">
      <div className="w-full max-w-md bg-white/20 backdrop-blur-xl rounded-2xl shadow-2xl p-8 animate-card">
        <h2 className="text-3xl font-semibold text-white mb-6 text-center drop-shadow-lg">
          signup
        </h2>

        <form className="space-y-4" onSubmit={handleSignup}>
          <div>
            <label htmlFor="first_name" className="block mb-1 text-sm font-medium text-white">
              Full Name
            </label>
            <input
              type="text"
              id="first_name"
              className="w-full px-3 py-2 rounded-lg bg-white/70 border border-gray-300 focus:ring-2 focus:ring-purple-400 outline-none"
              placeholder="full name"
              value={fname}
              onChange={(e)=>setFname(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor="phone" className="block mb-1 text-sm font-medium text-white">
              Username
            </label>
            <input
              type="username"
              id="username"
              className="w-full px-3 py-2 rounded-lg bg-white/70 border border-gray-300 focus:ring-2 focus:ring-purple-400 outline-none"
              placeholder="username"
              value={username}
              onChange={(e)=>setUsername(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor="phone" className="block mb-1 text-sm font-medium text-white">
              Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              className="w-full px-3 py-2 rounded-lg bg-white/70 border border-gray-300 focus:ring-2 focus:ring-purple-400 outline-none"
              placeholder="123-45-678"
              value={phone}
              onChange={(e)=>setPhone(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="email" className="block mb-1 text-sm font-medium text-white">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              className="w-full px-3 py-2 rounded-lg bg-white/70 border border-gray-300 focus:ring-2 focus:ring-purple-400 outline-none"
              placeholder="abcd@example.com"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block mb-1 text-sm font-medium text-white">
              Password
            </label>
            <input
              type="password"
              id="password"
              className="w-full px-3 py-2 rounded-lg bg-white/70 border border-gray-300 focus:ring-2 focus:ring-purple-400 outline-none"
              placeholder="•••••••••"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="confirm_password" className="block mb-1 text-sm font-medium text-white">
              Confirm Password
            </label>
            <input
              type="password"
              id="confirm_password"
              className="w-full px-3 py-2 rounded-lg bg-white/70 border border-gray-300 focus:ring-2 focus:ring-purple-400 outline-none"
              placeholder="•••••••••"
              
              required
            />
          </div>

          <div className="flex items-center">
            <input
              id="remember"
              type="checkbox"
              className="w-4 h-4 text-purple-600 bg-white border-gray-300 rounded focus:ring-purple-400"
              required
            />
            <label htmlFor="remember" className="ml-2 text-sm text-white">
              I agree to the{" "}
              <span className="text-yellow-300 underline cursor-pointer">Terms & Conditions</span>  
            </label>
            <Link
            to="/login" className="text-yellow-300 underline cursor-pointer">you have already account Login here...</Link>
          </div>

          <button className="w-full py-2 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg shadow-lg transition-transform duration-300 hover:scale-110 hover:shadow-purple-500/50">
            Signup
          </button>
        </form>
      </div>
    </div>
    <NotesApp/>
    </>
  );
};

export default Signup;
