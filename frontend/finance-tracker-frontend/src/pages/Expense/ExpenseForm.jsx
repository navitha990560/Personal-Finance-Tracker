function ExpenseForm({

    formData,

    setFormData,

    categories,

    editingId,

    handleSubmit

}) {

    const onSubmit = (e) => {

        e.preventDefault();

        if (

            formData.amount === "" ||

            formData.date === "" ||

            formData.categoryId === ""

        ) {

            alert("Please fill all mandatory fields.");

            return;

        }

        const expense = {

            amount: parseFloat(formData.amount),

            date: formData.date,

            description: formData.description,

            category: {

                id: parseInt(formData.categoryId)

            }

        };

        handleSubmit(expense);

    };

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };

    return (

        <form
            className="expense-form"
            onSubmit={onSubmit}
        >

            <input

                type="number"

                name="amount"

                placeholder="Amount"

                value={formData.amount}

                onChange={handleChange}

            />

            <input

                type="date"

                name="date"

                value={formData.date}

                onChange={handleChange}

            />

            <input

                type="text"

                name="description"

                placeholder="Description"

                value={formData.description}

                onChange={handleChange}

            />

            <select

                name="categoryId"

                value={formData.categoryId}

                onChange={handleChange}

            >

                <option value="">

                    Select Category

                </option>

                {

                    categories.map(category => (

                        <option

                            key={category.id}

                            value={category.id}

                        >

                            {category.categoryName}

                        </option>

                    ))

                }

            </select>

            <button type="submit">

                {

                    editingId === null

                        ? "Add Expense"

                        : "Update Expense"

                }

            </button>

        </form>

    );

}

export default ExpenseForm;