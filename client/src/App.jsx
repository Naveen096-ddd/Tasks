import React ,{useEffect} from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Signup from "./components/Signup";
import Login from "./components/Login";
import initializeToken from "./components/auth";
import Dashboard from "./components/Dashboard";
function App() {
  useEffect(() => {
    initializeToken();
  }, []);
  return (
    <Router>
      <Routes>
        {/* <Route path="/" element={<Navbar/>} /> */}
        <Route path='/' element={<Signup/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path='/dashboard' element={<Dashboard/>}/>
      </Routes>
    </Router>
  );
}

export default App;
