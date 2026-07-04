import "../Login/Login.css";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../../services/userService";

function Signup() {

    const navigate = useNavigate();

    const [user, setUser] = useState({
        fullName: "",
        email: "",
        password: ""
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {

        setUser({

            ...user,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await registerUser(user);

            alert("Registration Successful");

            navigate("/");

        } catch (error) {

    console.log(error.response);

    if (error.response?.data?.message) {
        setError(error.response.data.message);
    } else {
        setError("Registration failed.");
    }

}

    };

    return (

        <div className="login-container">

            <div className="login-card">

                <h2>Create Account</h2>

                <p>Register to use Finance Tracker</p>

                <form onSubmit={handleSubmit}>

                    <div className="form-group">

                        <label>Full Name</label>

                        <input

                            type="text"

                            name="fullName"

                            value={user.fullName}

                            onChange={handleChange}

                            required

                        />

                    </div>

                    <div className="form-group">

                        <label>Email</label>

                        <input

                            type="email"

                            name="email"

                            value={user.email}

                            onChange={handleChange}

                            required

                        />

                    </div>

                    <div className="form-group">

                        <label>Password</label>

                        <input

                            type="password"

                            name="password"

                            value={user.password}

                            onChange={handleChange}

                            required

                        />

                    </div>

                    {error &&

                        <p className="error-message">

                            {error}

                        </p>

                    }

                    <button>

                        Register

                    </button>

                </form>

                <p style={{marginTop:"15px"}}>

                    Already have an account?

                    <Link to="/">

                        Login

                    </Link>

                </p>

            </div>

        </div>

    );

}

export default Signup;