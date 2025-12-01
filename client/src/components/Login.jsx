import React,{useState} from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
// import { generateToken } from'./auth';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const DUMMY_API_URL = 'http://localhost:5000/users';

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!username || !password) {
        alert("Please fill all fields");
        return;
    }
    try {
        const response = await fetch(`${DUMMY_API_URL}?username=${username}&password=${password}`);
        const data = await response.json();
        if (data.length > 0) {
        alert("Login successful!");
        navigate('/dashboard');
        console.log("User found:", data[0]);
        setUsername('');
        setPassword('');
        } else {
        alert("Invalid username or password");
        }

    } catch (error) {
        console.error("Error:", error);
        alert("Something went wrong");
    }
  };
  return (
    <div className="flex items-center justify-center h-screen animate-bg-color-cycle">
      <form onSubmit={handleLogin} className="bg-white p-10 rounded-xl shadow-2xl w-96 space-y-4">
        <h1 className="text-2xl font-bold text-center mb-4">Login</h1>
        <input
          type="text"
          placeholder="Username"
          className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
        >
          Login
        </button>
        <p className="text-sm text-center text-gray-500">
          Don't have an account?{" "}
          <Link
            to="/"
            className="text-blue-600 hover:text-blue-800 transition"
          >
            Sign Up
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
