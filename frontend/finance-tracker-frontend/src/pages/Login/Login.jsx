import "./Login.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../services/userService";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const response = await loginUser(email, password);

            // Save logged-in user in session storage
            localStorage.setItem(
    "loggedInUser",
    JSON.stringify(response.data)
);

            setError("");

            // Redirect to Dashboard
            navigate("/dashboard");

        } catch (err) {

            setError("Invalid Email or Password");
        }
    };

    return (
        <div className="login-container">

            <div className="login-card">

                <h2>Personal Finance Tracker</h2>

                <p>Please login to continue</p>

                <form onSubmit={handleLogin}>

                    <div className="form-group">

                        <label>Email</label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                    </div>

                    <div className="form-group">

                        <label>Password</label>

                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                    </div>

                    {error && (
                        <p className="error-message">{error}</p>
                    )}

                    <button type="submit">
                        Login
                    </button>

                    <p style={{marginTop:"15px"}}>

    New User?

    <span
        style={{
            color:"#2563eb",
            cursor:"pointer",
            marginLeft:"5px"
        }}
        onClick={() => navigate("/signup")}
    >

        Create Account

    </span>

</p>

                </form>

            </div>

        </div>
    );
}

export default Login;