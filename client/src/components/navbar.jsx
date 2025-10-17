
import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import AuthContext from "../context/authContext";

axios.defaults.withCredentials = true;

function Navbar() {
    const { isAuth, setIsAuth, setUser } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await axios.post("http://localhost:5000/api/logout", {}, { withCredentials: true });
            setUser(null);
            setIsAuth(false);
            navigate("/login");
        } catch (err) {
            console.error("Logout error:", err);
        }
    };

    return (
        <div className="flex flex-col lg:flex-row justify-between px-10 py-3 bg-purple-600 text-white">
            <h2 className="font-bold text-2xl text-center lg:text-left">Form</h2>

            <ul className="flex justify-center list-none gap-5 cursor-pointer">
                <Link to="/">Home</Link>
                <Link to="/Signup">Signup</Link>
                {!isAuth && <Link to="/Login">Login</Link>}
                {isAuth && (
                    <Link to="#" onClick={handleLogout}>
                        Logout
                    </Link>
                )}
            </ul>
        </div>
    );
}

export default Navbar;
