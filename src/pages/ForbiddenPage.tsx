import React from "react";
import { useNavigate } from "react-router-dom";

export default function ForbiddenPage() {
    const navigate = useNavigate();

    return (
        <div style={styles.container}>
            <h1 style={styles.title}>403 - Forbidden</h1>
            <p style={styles.message}>You don’t have permission to access this page.</p>
            <button style={styles.button} onClick={() => navigate("/")}>
                Go to Dashboard
            </button>
        </div>
    );
}

const styles: { [key: string]: React.CSSProperties } = {
    container: {
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "80vh",
        textAlign: "center",
        backgroundColor: "#f8f8f8",
        padding: "20px",
    },
    title: {
        fontSize: "3rem",
        color: "#d32f2f",
        marginBottom: "10px",
    },
    message: {
        fontSize: "1.25rem",
        marginBottom: "20px",
        color: "#333",
    },
    button: {
        backgroundColor: "#1976d2",
        color: "white",
        border: "none",
        padding: "10px 20px",
        fontSize: "1rem",
        cursor: "pointer",
        borderRadius: "6px",
    },
};
