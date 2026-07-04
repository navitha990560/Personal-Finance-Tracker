import { useEffect, useState } from "react";
import "./Category.css";

import {
    getAllCategories,
    addCategory,
    updateCategory,
    deleteCategory
} from "../../services/categoryService";

function Category() {

    const [categories, setCategories] = useState([]);
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        categoryName: "",
        type: "Income"
    });

    useEffect(() => {
        loadCategories();
    }, []);

    const loadCategories = async () => {
        try {
            const response = await getAllCategories();
            setCategories(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const clearForm = () => {
        setEditingId(null);

        setFormData({
            categoryName: "",
            type: "Income"
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (formData.categoryName.trim() === "")
            return;

        try {

            if (editingId === null) {

                await addCategory(formData);

            } else {

                await updateCategory(editingId, formData);

            }

            clearForm();

            loadCategories();

        } catch (error) {

            console.log(error);

        }

    };

    const handleEdit = (category) => {

        setEditingId(category.id);

        setFormData({

            categoryName: category.categoryName,

            type: category.type

        });

    };

    const handleDelete = async (id) => {

        if (!window.confirm("Delete Category?"))
            return;

        await deleteCategory(id);

        loadCategories();

    };

    return (

        <div className="category-container">

            <div className="page-header">

                <h2>📂 Category Management</h2>

                <p>Manage Income and Expense Categories</p>

            </div>

            <form
                className="category-form"
                onSubmit={handleSubmit}
            >

                <input

                    type="text"

                    placeholder="Category Name"

                    value={formData.categoryName}

                    onChange={(e) =>
                        setFormData({
                            ...formData,
                            categoryName: e.target.value
                        })
                    }

                />

                <select

                    value={formData.type}

                    onChange={(e) =>
                        setFormData({
                            ...formData,
                            type: e.target.value
                        })
                    }

                >

                    <option>Income</option>

                    <option>Expense</option>

                </select>

                <button>

                    {editingId == null ?

                        "Add Category"

                        :

                        "Update Category"}

                </button>

            </form>

            <table className="category-table">

                <thead>

                    <tr>

                        <th>ID</th>

                        <th>Name</th>

                        <th>Type</th>

                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        categories.map(category => (

                            <tr key={category.id}>

                                <td>{category.id}</td>

                                <td>{category.categoryName}</td>

                                <td>{category.type}</td>

                                <td>

                                    <button
                                        onClick={() => handleEdit(category)}
                                    >

                                        Edit

                                    </button>

                                    <button
                                        onClick={() => handleDelete(category.id)}
                                    >

                                        Delete

                                    </button>

                                </td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}

export default Category;