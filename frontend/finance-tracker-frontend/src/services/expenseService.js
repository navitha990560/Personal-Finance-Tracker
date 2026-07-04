import axios from "axios";

const API_URL = "http://localhost:8080/api/expense";

const getUserId = () => {
    const user = JSON.parse(localStorage.getItem("loggedInUser"));
    return user.id;
};

export const getAllExpenses = () =>
    axios.get(`${API_URL}?userId=${getUserId()}`);

export const addExpense = (expense) =>
    axios.post(
        `${API_URL}?userId=${getUserId()}`,
        expense
    );

export const updateExpense = (id, expense) =>
    axios.put(
        `${API_URL}/${id}?userId=${getUserId()}`,
        expense
    );

export const deleteExpense = (id) =>
    axios.delete(`${API_URL}/${id}`);

export const searchExpense = (keyword) =>
    axios.get(
        `${API_URL}/search?userId=${getUserId()}&keyword=${keyword}`
    );

export const filterExpense = (startDate, endDate) =>
    axios.get(
        `${API_URL}/filter?userId=${getUserId()}&startDate=${startDate}&endDate=${endDate}`
    );