import "./DashboardCard.css";

function DashboardCard({ title, value, icon, color }) {

    return (

        <div
            className="dashboard-card"
            style={{ borderLeft: `6px solid ${color}` }}
        >

            <div className="card-header">

                <h3>{title}</h3>

                <span
                    className="dashboard-icon"
                    style={{ color: color }}
                >
                    {icon}
                </span>

            </div>

            <h2>{value}</h2>

        </div>

    );

}

export default DashboardCard;