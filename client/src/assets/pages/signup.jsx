// import { useState } from "react";
// import axios from "axios";
// function Signup() {
//     const [name, setName] = useState("");
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
//     const handleLogin = async () => {
//         try {
//             const res = await axios.post("http://localhost:5000/api/signup", {
//                 name,
//                 email,
//                 password
//             });
//             const data = await res.data;
//             console.log(data);
//         } catch (err) {
//             if (err.response) {
//                 console.log("Error Response:", err.response.data);
//                 alert(err.response.data.message);
//             } else {
//                 console.log("Network Error:", err);
//             }
//         }
//     };

//     return (
//         <div className="flex flex-col gap-5 rounded-md shadow-md  w-fit auto-max p-3 mt-[30vh] ml-[80vh] justify-center">
//             <input type="text" name="name" id="name" placeholder="Enter your Name:"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//                 className="px-2 border-2 rounded-lg py-2 w-[300px] border-purple-100 transition-all delay-100 ease-in-out focus:border-purple-500 outline-none" />
//             <input type="email" name="email" id="email" placeholder="Enter your email:"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="px-2 border-2 rounded-lg py-2 w-[300px] border-purple-100 transition-all delay-100 ease-in-out focus:border-purple-500 outline-none" />
//             <input type="password" name="password" id="password" placeholder="Enter your password:"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 className="px-2 border-2 rounded-lg py-2 w-[300px] border-purple-100 transition-all delay-100 ease-in-out focus:border-purple-500 outline-none" />
//             <button type="submit"
//                 onClick={handleLogin}
//                 className="px-3 py-2 bg-purple-500 rounded-full text-white shadow-md">Log in</button>
//         </div>
//     );
// }

// export default Signup
import { useState } from "react";
import axios from "axios";
function Signup() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false); // Add loading state
    const handleSignup = async (e) => {
        e.preventDefault(); // Prevent form submission if wrapped in <form>

        // Basic validation
        if (!name || !email || !password) {
            alert("Please fill in all fields");
            return;
        }
        setLoading(true);
        try {
            const res = await axios.post("http://localhost:5000/api/signup", {
                name,
                email,
                password
            });
            const data = res.data; // No need for await here
            console.log("Success:", data);
            alert("Signup successful!"); // Or redirect to login
            // Reset form
            setName("");
            setEmail("");
            setPassword("");
        } catch (err) {
            if (err.response) {
                console.log("Error Response:", err.response.data);
                alert(err.response.data.message || "Signup failed");
            } else if (err.code === 'ERR_NETWORK') {
                console.log("Network Error:", err.message);
                alert("Network error: Unable to connect to server. Check if the backend is running.");
            } else {
                console.log("Other Error:", err);
                alert("An unexpected error occurred.");
            }
        } finally {
            setLoading(false);
        }
    };
    return (
        <form onSubmit={handleSignup} className="flex flex-col gap-5 rounded-md shadow-md w-fit max-w-xs p-3 mt-[30vh] ml-[80vh] justify-center">
            <input
                type="text"
                name="name"
                id="name"
                placeholder="Enter your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="px-2 border-2 rounded-lg py-2 w-full border-purple-100 transition-all delay-100 ease-in-out focus:border-purple-500 outline-none"
            />
            <input
                type="email"
                name="email"
                id="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="px-2 border-2 rounded-lg py-2 w-full border-purple-100 transition-all delay-100 ease-in-out focus:border-purple-500 outline-none"
            />
            <input
                type="password"
                name="password"
                id="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="px-2 border-2 rounded-lg py-2 w-full border-purple-100 transition-all delay-100 ease-in-out focus:border-purple-500 outline-none"
            />
            <button
                type="submit"
                disabled={loading}
                className="px-3 py-2 bg-purple-500 rounded-full text-white shadow-md disabled:opacity-50"
            >
                {loading ? "Signing up..." : "Sign Up"}
            </button>
        </form>
    );
}
export default Signup;
