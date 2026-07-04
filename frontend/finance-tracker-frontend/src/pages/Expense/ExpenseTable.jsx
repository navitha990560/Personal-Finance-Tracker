function ExpenseTable({

    expenseList,

    handleEdit,

    handleDelete

}) {

    return (

        <table className="expense-table">

            <thead>

                <tr>

                    <th>ID</th>

                    <th>Amount</th>

                    <th>Date</th>

                    <th>Description</th>

                    <th>Category</th>

                    <th>Actions</th>

                </tr>

            </thead>

            <tbody>

                {

                    expenseList.length === 0 ?

                        (

                            <tr>

                                <td
                                    colSpan="6"
                                    style={{ textAlign: "center" }}
                                >

                                    No Expense Records Found

                                </td>

                            </tr>

                        )

                        :

                        (

                            expenseList.map((expense) => (

                                <tr key={expense.id}>

                                    <td>{expense.id}</td>

                                    <td>₹ {expense.amount}</td>

                                    <td>{expense.date}</td>

                                    <td>{expense.description}</td>

                                    <td>

                                        {

                                            expense.category

                                                ? expense.category.categoryName

                                                : "N/A"

                                        }

                                    </td>

                                    <td>

                                        <button
                                            onClick={() => handleEdit(expense)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() => handleDelete(expense.id)}
                                        >
                                            Delete
                                        </button>

                                    </td>

                                </tr>

                            ))

                        )

                }

            </tbody>

        </table>

    );

}

export default ExpenseTable;