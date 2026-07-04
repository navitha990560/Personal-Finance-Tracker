import { NavLink, useNavigate } from "react-router-dom";
import "./Layout.css";

function Sidebar() {

    const navigate = useNavigate();

    const logout = () => {

        sessionStorage.removeItem("loggedInUser");

        navigate("/");

    };

    return (

        <aside className="sidebar">

            <h2 className="logo">

                💰 Finance Tracker

            </h2>

            <nav>

                <NavLink
                    to="/dashboard"
                    className={({ isActive }) =>
                        isActive ? "active-link nav-item" : "nav-item"
                    }
                >
                    📊 Dashboard
                </NavLink>

                <NavLink
                    to="/income"
                    className={({ isActive }) =>
                        isActive ? "active-link nav-item" : "nav-item"
                    }
                >
                    💵 Income
                </NavLink>

                <NavLink
                    to="/expense"
                    className={({ isActive }) =>
                        isActive ? "active-link nav-item" : "nav-item"
                    }
                >
                    💸 Expense
                </NavLink>

                <NavLink
                    to="/categories"
                    className={({ isActive }) =>
                        isActive ? "active-link nav-item" : "nav-item"
                    }
                >
                    📂 Categories
                </NavLink>

            </nav>

            <button

                className="logout-btn"

                onClick={logout}

            >

                🚪 Logout

            </button>

        </aside>

    );

}

export default Sidebar;