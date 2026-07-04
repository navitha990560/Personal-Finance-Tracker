import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    ArcElement,
    Tooltip,
    Legend
} from "chart.js";

import { Bar, Pie } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    ArcElement,
    Tooltip,
    Legend
);

function DashboardCharts({ dashboardData }) {

    const barData = {
        labels: ["Income", "Expense"],
        datasets: [
            {
                label: "Amount (₹)",
                data: [
                    dashboardData.totalIncome,
                    dashboardData.totalExpense
                ],
                backgroundColor: [
                    "#22c55e",
                    "#ef4444"
                ],
                borderRadius: 8
            }
        ]
    };

    const pieData = {
        labels: [
            "Income",
            "Expense",
            "Balance"
        ],
        datasets: [
            {
                data: [
                    dashboardData.totalIncome,
                    dashboardData.totalExpense,
                    dashboardData.balance
                ],
                backgroundColor: [
                    "#22c55e",
                    "#ef4444",
                    "#3b82f6"
                ]
            }
        ]
    };

    const options = {
        responsive: true,
        plugins: {
            legend: {
                position: "bottom"
            }
        }
    };

    return (

        <div className="chart-section">

            <div className="chart-card">

                <h3>📊 Income vs Expense</h3>

                <Bar
                    data={barData}
                    options={options}
                />

            </div>

            <div className="chart-card">

                <h3>🥧 Finance Distribution</h3>

                <Pie
                    data={pieData}
                    options={options}
                />

            </div>

        </div>

    );

}

export default DashboardCharts;