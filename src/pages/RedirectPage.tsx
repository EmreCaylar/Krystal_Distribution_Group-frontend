import React from "react";
import { useNavigate } from "react-router-dom";
import { useSecurityContext } from "../hooks/useSecurityContext";

export default function RedirectPage() {
    const navigate = useNavigate();
    const { loggedInUser } = useSecurityContext();
    console.log("efe")
    // Determine if user is a manager
    const isManager = loggedInUser?.roles.includes("manager");

    // Target route based on role
    const targetRoute = isManager ? "/dashboard" : "/appointment/new";

    return (
        <div style={styles.container}>
            <div style={styles.card} onClick={() => navigate(targetRoute)}>
                <h2 style={styles.title}>
                    {isManager ? "Go to Dashboard" : "Book an Appointment"}
                </h2>
                <p style={styles.subtitle}>
                    {isManager
                        ? "Manage your warehouse and operations."
                        : "Schedule your next truck appointment easily."}
                </p>
            </div>
        </div>
    );
}

const styles: { [key: string]: React.CSSProperties } = {
    container: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "80vh",
        backgroundColor: "#f4f4f4",
    },
    card: {
        backgroundColor: "#fff",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        padding: "30px",
        textAlign: "center",
        cursor: "pointer",
        transition: "transform 0.2s ease",
        maxWidth: "300px",
    },
    title: {
        fontSize: "1.5rem",
        marginBottom: "10px",
        color: "#333",
    },
    subtitle: {
        fontSize: "1rem",
        color: "#555",
    },
};
