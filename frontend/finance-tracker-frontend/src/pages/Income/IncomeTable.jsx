function IncomeTable({

    incomeList,

    handleEdit,

    handleDelete

}) {

    return (

        <table className="income-table">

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

                    incomeList.length === 0 ?

                        (

                            <tr>

                                <td
                                    colSpan="6"
                                    style={{ textAlign: "center" }}
                                >

                                    No Income Records Found

                                </td>

                            </tr>

                        )

                        :

                        (

                            incomeList.map((income) => (

                                <tr key={income.id}>

                                    <td>{income.id}</td>

                                    <td>₹ {income.amount}</td>

                                    <td>{income.date}</td>

                                    <td>{income.description}</td>

                                    <td>

                                        {

                                            income.category

                                                ? income.category.categoryName

                                                : "N/A"

                                        }

                                    </td>

                                    <td>

                                        <button

                                            onClick={() => handleEdit(income)}

                                        >

                                            Edit

                                        </button>

                                        <button

                                            onClick={() => handleDelete(income.id)}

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

export default IncomeTable;