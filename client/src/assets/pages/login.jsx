import { useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import AuthContext from "../../context/authContext";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const { setIsAuth } = useContext(AuthContext);

    const handleLogin = async () => {
        try {
            const res = await axios.post("http://localhost:5000/api/login", {
                email,
                password,
            });

            const data = res.data;
            console.log(data);

            setIsAuth(true);
            navigate("/users");
        } catch (err) {
            if (err.response) {
                console.log("Error Response:", err.response.data);
                alert(err.response.data.message);
            } else {
                console.log("Network Error:", err);
            }
        }
    };

    return (
        <div className="flex flex-col gap-5 rounded-md shadow-md w-fit auto-max p-3 mt-[30vh] ml-[80vh] justify-center">
            <input
                type="email"
                name="email"
                id="email"
                placeholder="Enter your email:"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="px-2 border-2 rounded-lg py-2 w-[300px] border-purple-100 transition-all delay-100 ease-in-out focus:border-purple-500 outline-none"
            />
            <input
                type="password"
                name="password"
                id="password"
                placeholder="Enter your password:"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="px-2 border-2 rounded-lg py-2 w-[300px] border-purple-100 transition-all delay-100 ease-in-out focus:border-purple-500 outline-none"
            />
            <button
                type="submit"
                onClick={handleLogin}
                className="px-3 py-2 bg-purple-500 rounded-full text-white shadow-md"
            >
                Log in
            </button>
        </div>
    );
}

export default Login;
