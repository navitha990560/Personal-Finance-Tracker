import "./IncomeExpenseChart.css";

import {

    ResponsiveContainer,

    BarChart,

    Bar,

    XAxis,

    YAxis,

    CartesianGrid,

    Tooltip,

    Legend

} from "recharts";

function IncomeExpenseChart({ totalIncome, totalExpense }) {

    const data = [

        {
            name: "Finance",
            Income: totalIncome,
            Expense: totalExpense
        }

    ];

    return (

        <div className="chart-container">

            <h2>Income vs Expense</h2>

            <ResponsiveContainer
                width="100%"
                height={350}
            >

                <BarChart data={data}>

                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="name" />

                    <YAxis />

                    <Tooltip />

                    <Legend />

                    <Bar
                        dataKey="Income"
                        fill="#22c55e"
                    />

                    <Bar
                        dataKey="Expense"
                        fill="#ef4444"
                    />

                </BarChart>

            </ResponsiveContainer>

        </div>

    );

}

export default IncomeExpenseChart;