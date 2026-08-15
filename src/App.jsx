import { useState } from "react";
import "./App.css";
import Signup from "./pages/signup";
import Login from "./pages/login";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoutes from "./components/protectedRoutes"
import Tasks from "./pages/tasks";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/signup" element={<Signup />}/>
        <Route path="/login"  element={<Login />}/>
        <Route path="/tasks"  element={<ProtectedRoutes><Tasks/></ProtectedRoutes>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
