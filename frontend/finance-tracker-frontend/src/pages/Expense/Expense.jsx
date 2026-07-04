import { useEffect, useState } from "react";
import "./Expense.css";

import ExpenseForm from "./ExpenseForm";
import ExpenseTable from "./ExpenseTable";

import {
    getAllExpenses,
    addExpense,
    updateExpense,
    deleteExpense
} from "../../services/expenseService";

import { getAllCategories } from "../../services/categoryService";

function Expense() {

    const [expenseList, setExpenseList] = useState([]);
    const [categories, setCategories] = useState([]);

    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        amount: "",
        date: "",
        description: "",
        categoryId: ""
    });

    useEffect(() => {

        loadExpenses();
        loadCategories();

    }, []);

    const loadExpenses = async () => {

        try {

            const response = await getAllExpenses();

            setExpenseList(response.data);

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

    const handleSubmit = async (expense) => {

        try {

            if (editingId === null) {

                await addExpense(expense);

            } else {

                await updateExpense(editingId, expense);

            }

            clearForm();

            loadExpenses();

        } catch (error) {

            console.error(error);

        }

    };

    const handleEdit = (expense) => {

        setEditingId(expense.id);

        setFormData({

            amount: expense.amount,
            date: expense.date,
            description: expense.description,
            categoryId: expense.category.id

        });

    };

    const handleDelete = async (id) => {

        if (!window.confirm("Delete this expense?")) {

            return;

        }

        try {

            await deleteExpense(id);

            loadExpenses();

        } catch (error) {

            console.error(error);

        }

    };

    return (

        <div className="expense-container">

            <div className="page-header">

    <h2>💸 Expense Management</h2>

    <p>

        Add, Update and Manage all your expense records.

    </p>

</div>

            <ExpenseForm

                formData={formData}
                setFormData={setFormData}
                categories={categories}
                editingId={editingId}
                handleSubmit={handleSubmit}

            />

            <ExpenseTable

                expenseList={expenseList}
                handleEdit={handleEdit}
                handleDelete={handleDelete}

            />

        </div>

    );

}

export default Expense;