import { useEffect, useState } from "react";
import "./Income.css";

import IncomeForm from "./IncomeForm";
import IncomeTable from "./IncomeTable";

import {
    getAllIncome,
    addIncome,
    updateIncome,
    deleteIncome
} from "../../services/incomeService";

import { getAllCategories } from "../../services/categoryService";

function Income() {

    const [incomeList, setIncomeList] = useState([]);
    const [categories, setCategories] = useState([]);

    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        amount: "",
        date: "",
        description: "",
        categoryId: ""
    });

    useEffect(() => {

        loadIncome();

        loadCategories();

    }, []);

    const loadIncome = async () => {

        try {

            const response = await getAllIncome();

            setIncomeList(response.data);

        } catch (error) {

            console.error(error);

        }

    };

    const loadCategories = async () => {

        try {

            const response = await getAllCategories();

            setCategories(response.data);

        } catch (error) {

            console.error(error);

        }

    };

    const clearForm = () => {

        setEditingId(null);

        setFormData({
            amount: "",
            date: "",
            description: "",
            categoryId: ""
        });

    };

    const handleSubmit = async (income) => {

        try {

            if (editingId === null) {

                await addIncome(income);

            } else {

                await updateIncome(editingId, income);

            }

            clearForm();

            loadIncome();

        }

        catch (error) {

            console.error(error);

        }

    };

    const handleEdit = (income) => {

        setEditingId(income.id);

        setFormData({

            amount: income.amount,

            date: income.date,

            description: income.description,

            categoryId: income.category.id

        });

    };

    const handleDelete = async (id) => {

        if (!window.confirm("Delete this income?")) {

            return;

        }

        try {

            await deleteIncome(id);

            loadIncome();

        }

        catch (error) {

            console.error(error);

        }

    };

    return (

        <div className="income-container">

            <div className="page-header">

    <h2>💰 Income Management</h2>

    <p>

        Add, Update and Manage all your income records.

    </p>

</div>

            <IncomeForm

                formData={formData}

                setFormData={setFormData}

                categories={categories}

                editingId={editingId}

                handleSubmit={handleSubmit}

            />

            <IncomeTable

                incomeList={incomeList}

                handleEdit={handleEdit}

                handleDelete={handleDelete}

            />

        </div>

    );

}

export default Income;