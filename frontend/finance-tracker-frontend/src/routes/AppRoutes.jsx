import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/Login/Login";
import Dashboard from "../pages/Dashboard/Dashboard";
import Category from "../pages/Category/Category";
import Income from "../pages/Income/Income";
import Expense from "../pages/Expense/Expense";

import ProtectedRoute from "./ProtectedRoute";
import MainLayout from "../components/Layout/MainLayout";
import Signup from "../pages/Signup/Signup";

function AppRoutes() {

    return (

        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={<Login />}
                />

                <Route
                    element={
                        <ProtectedRoute>
                            <MainLayout />
                        </ProtectedRoute>
                    }
                >

                    <Route
                        path="/dashboard"
                        element={<Dashboard />}
                    />

                    <Route
                        path="/categories"
                        element={<Category />}
                    />

                    <Route
                        path="/income"
                        element={<Income />}
                    />

                    <Route
                        path="/expense"
                        element={<Expense />}
                    />

                </Route>

                <Route

    path="/signup"

    element={<Signup />}

/>

            </Routes>

        </BrowserRouter>

    );

}

export default AppRoutes;