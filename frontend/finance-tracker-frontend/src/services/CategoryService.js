import axios from "axios";

const API_URL = "http://localhost:8080/api/categories";

const getUserId = () => {
    const user = JSON.parse(localStorage.getItem("loggedInUser"));
    return user.id;
};

export const getAllCategories = () =>
    axios.get(`${API_URL}?userId=${getUserId()}`);

export const addCategory = (category) =>
    axios.post(
        `${API_URL}?userId=${getUserId()}`,
        category
    );

export const updateCategory = (id, category) =>
    axios.put(
        `${API_URL}/${id}?userId=${getUserId()}`,
        category
    );

export const deleteCategory = (id) =>
    axios.delete(`${API_URL}/${id}`);