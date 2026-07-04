import "./Dashboard.css";
import { useEffect, useState } from "react";
import {
    getDashboardData,
    getRecentTransactions
} from "../../services/dashboardService";

import DashboardCharts from "../../components/DashboardCharts";

function Dashboard() {

    const [dashboardData, setDashboardData] = useState({
        totalIncome: 0,
        totalExpense: 0,
        balance: 0,
        totalCategories: 0
    });

    const [recentTransactions, setRecentTransactions] = useState({
        income: [],
        expense: []
    });

    useEffect(() => {

        loadDashboard();
        loadRecentTransactions();

    }, []);

    const loadDashboard = async () => {

        try {

            const response = await getDashboardData();

            setDashboardData(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    const loadRecentTransactions = async () => {

        try {

            const response = await getRecentTransactions();

            setRecentTransactions(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    return (

<div className="dashboard-container">

    <div className="dashboard-header">

        <h1 className="dashboard-title">📊 Dashboard</h1>

        <p className="dashboard-subtitle">
            Welcome to your Personal Finance Tracker
        </p>

    </div>

    {/* Cards */}

    <div className="dashboard-cards">

        <div className="dashboard-card income-card">

            <h3>Total Income</h3>

            <h2>₹ {dashboardData.totalIncome}</h2>

        </div>

        <div className="dashboard-card expense-card">

            <h3>Total Expense</h3>

            <h2>₹ {dashboardData.totalExpense}</h2>

        </div>

        <div className="dashboard-card balance-card">

            <h3>Current Balance</h3>

            <h2>₹ {dashboardData.balance}</h2>

        </div>

        <div className="dashboard-card category-card">

            <h3>Total Categories</h3>

            <h2>{dashboardData.totalCategories}</h2>

        </div>

    </div>

    {/* Charts */}

    <div className="dashboard-chart-section">

        <DashboardCharts
    dashboardData={dashboardData}
/>

    </div>

    {/* Bottom */}

    <div className="dashboard-bottom">

        <div className="transactions-card">

            <h3>🧾 Recent Income</h3>

            {

                recentTransactions.income.length === 0 ?

                    <p>No Income Found</p>

                    :

                    recentTransactions.income.map(item => (

                        <div
                            className="transaction"
                            key={item.id}
                        >

                            <span>{item.description}</span>

                            <strong style={{color:"#16a34a"}}>

                                ₹ {item.amount}

                            </strong>

                        </div>

                    ))

            }

            <hr />

            <h3 style={{marginTop:"20px"}}>

                💸 Recent Expense

            </h3>

            {

                recentTransactions.expense.length === 0 ?

                    <p>No Expense Found</p>

                    :

                    recentTransactions.expense.map(item => (

                        <div
                            className="transaction"
                            key={item.id}
                        >

                            <span>{item.description}</span>

                            <strong style={{color:"#dc2626"}}>

                                ₹ {item.amount}

                            </strong>

                        </div>

                    ))

            }

        </div>

        <div className="summary-card">

            <h3>📈 Financial Summary</h3>

            <p>💰 Income : ₹ {dashboardData.totalIncome}</p>

            <p>💸 Expense : ₹ {dashboardData.totalExpense}</p>

            <p>🏦 Balance : ₹ {dashboardData.balance}</p>

            <p>📂 Categories : {dashboardData.totalCategories}</p>

        </div>

    </div>

</div>

);

}

export default Dashboard;