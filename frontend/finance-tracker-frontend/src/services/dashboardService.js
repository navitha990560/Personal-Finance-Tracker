import axios from "axios";

const API_URL = "http://localhost:8080/api";

const getUserId = () => {
    const user = JSON.parse(localStorage.getItem("loggedInUser"));
    return user.id;
};

export const getDashboardData = () => {
    return axios.get(
        `${API_URL}/dashboard?userId=${getUserId()}`
    );
};

export const getRecentTransactions = () => {
    return axios.get(
        `${API_URL}/recent-transactions?userId=${getUserId()}`
    );
};