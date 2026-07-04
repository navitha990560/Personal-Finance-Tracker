import axios from "axios";

const API_URL = "http://localhost:8080/api/income";

const getUserId = () => {
    const user = JSON.parse(localStorage.getItem("loggedInUser"));
    return user.id;
};

export const getAllIncome = () =>
    axios.get(`${API_URL}?userId=${getUserId()}`);

export const addIncome = (income) =>
    axios.post(
        `${API_URL}?userId=${getUserId()}`,
        income
    );

export const updateIncome = (id, income) =>
    axios.put(
        `${API_URL}/${id}?userId=${getUserId()}`,
        income
    );

export const deleteIncome = (id) =>
    axios.delete(`${API_URL}/${id}`);

export const searchIncome = (keyword) =>
    axios.get(
        `${API_URL}/search?userId=${getUserId()}&keyword=${keyword}`
    );

export const filterIncome = (startDate, endDate) =>
    axios.get(
        `${API_URL}/filter?userId=${getUserId()}&startDate=${startDate}&endDate=${endDate}`
    );