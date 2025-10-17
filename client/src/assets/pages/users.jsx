
import React, { useEffect, useContext } from "react";
import axios from "axios";
import AuthContext from "../../context/authContext";

axios.defaults.withCredentials = true;

function Users() {
    const { user, setUser } = useContext(AuthContext);

    const refreshToken = async () => {
        try {
            const res = await axios.get("http://localhost:5000/api/refresh", {
                withCredentials: true,
            });
            const data = res.data;
            return data;
        } catch (err) {
            console.log("Error refreshing token:", err);
        }
    };

    const sendRequest = async () => {
        try {
            const res = await axios.get("http://localhost:5000/api/user", {
                withCredentials: true,
            });
            const data = res.data;
            console.log("User data:", data);
            setUser(data.user);
        } catch (error) {
            console.error("Error fetching user:", error);
        }
    };

    useEffect(() => {
        sendRequest();
        const interval = setInterval(async () => {
            const data = await refreshToken();
            if (data) await sendRequest();
        }, 1000 * 29);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex justify-center items-center h-[80vh]">
            {user && user.name ? (
                <h1>Welcome {user.name} 🎉</h1>
            ) : (
                <h1>Loading user info...</h1>
            )}
        </div>
    );
}

export default Users;

