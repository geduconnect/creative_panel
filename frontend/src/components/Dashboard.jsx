import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

export default function Dashboard() {
    const [role, setRole] = useState(null);

    useEffect(() => {
        api.get("/api/auth/me", { withCredentials: true })
            .then(res => setRole(res.data.role))
            .catch(() => setRole(null));
    }, []);

    return (
        <div className="dashboard-container">
            <h2>Dashboard</h2>
            <p>Quick Access</p>

            <div className="dashboard-cards">

                {role === "admin" && (
                    <>
                        <Link className="dashboard-card" to="/admin/users">Manage Users</Link>
                        <Link className="dashboard-card" to="/admin/creatives">Creatives</Link>
                        <Link className="dashboard-card" to="/cro/creatives">Creative List</Link>
                    </>
                )}

                {role === "cro" && (
                    <>
                        <Link className="dashboard-card" to="/cro/panel">Panel Generator</Link>
                        <Link className="dashboard-card" to="/cro/creatives">Creative History</Link>
                    </>
                )}
            </div>
        </div>
    );
}
