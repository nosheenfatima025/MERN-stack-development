import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../utils/api";
import "./Auth.css";

const Register = () => {
    const [form, setForm] = useState({ name: "", email: "", password: "" });
    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();
        try {
            await API.post("/auth/register", form);
            alert("Signup successful! Please login.");
            navigate("/login");
        } catch (err) {
            alert(err.response.data.message);
        }
    };

    return (
        <div className="auth-container">
            <h2>Signup</h2>
            <form onSubmit={handleSignup}>
                <input type="text" placeholder="Name"
                    onChange={(e) => setForm({ ...form, name: e.target.value })} />
                <input type="email" placeholder="Email"
                    onChange={(e) => setForm({ ...form, email: e.target.value })} />
                <input type="password" placeholder="Password"
                    onChange={(e) => setForm({ ...form, password: e.target.value })} />
                <button type="submit">Signup</button>
            </form>
            <p>
                Already have an account? <Link to="/login">Login</Link>
            </p>
        </div>
    );
};

export default Register;
