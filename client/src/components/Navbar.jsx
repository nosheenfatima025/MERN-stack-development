import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <nav className="navbar">
            <h2 className="logo">MyTodoApp 📝</h2>
            <div className="links">
                {!token ? (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Signup</Link>
                    </>
                ) : (
                    <button onClick={handleLogout} className="logout-btn">Logout</button>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
