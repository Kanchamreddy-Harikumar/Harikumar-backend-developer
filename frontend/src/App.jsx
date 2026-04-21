import { Routes, Route } from "react-router-dom";
import Login from "./components/login/Login.jsx";
import Signup from "./components/signup/Signup.jsx";
import Home from "./components/home/Home.jsx";
function App() {
  return (
    <Routes>
      <Route path="/auth/login" element={<Login />} />
      <Route path="/auth/signup" element={<Signup />} />

      <Route path="/home" element={<Home />} />
    </Routes>
  );
}

export default App;
