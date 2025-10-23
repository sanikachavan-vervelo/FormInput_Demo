import { Routes, Route } from "react-router-dom";
import Register from "./Pages/Register";
import Login from "./Pages/Login";
import Home from "./Pages/Home";
import { useState } from "react";

export default function App() {
  const [registeredUser, setRegisteredUser] = useState<{ name: string; email: string; password: string } | null>(null);
  return (
    <Routes>
      <Route path="/" element={<Register setRegisteredUser={setRegisteredUser}/>} />
      <Route path="/login" element={<Login registeredUser={registeredUser}/>} />
      <Route path="/home" element={<Home/>} />
    </Routes>
  );
}
