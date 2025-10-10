import React, { useState, useEffect } from "react";

export default function TimeDisplay() {
    const [timeData, setTimeData] = useState(null);
    const [viewMode, setViewMode] = useState("short");
    const [error, setError] = useState(null);

    const fetchTime = async () => {
        try {
            const response = await fetch("https://timeapi.io/api/Time/current/zone?timeZone=Europe/Kyiv");
            if (!response.ok) throw new Error("Помилка при отриманні даних");
            const data = await response.json();
            setTimeData(data);
            setError(null);
        } catch (err) {
            console.error(err);
            setError("Не вдалося отримати дані часу");
        }
    };

    useEffect(() => {
        fetchTime();
        const interval = setInterval(fetchTime, 1000);
        return () => clearInterval(interval);
    }, []);

    if (error) return <p>{error}</p>;
    if (!timeData) return <p>Завантаження часу...</p>;

    const shortTime = timeData.time;
    const fullDate = `${timeData.date} ${timeData.time}`;

    return (
        <div style={styles.container}>
            <h1>Поточний час</h1>
            {viewMode === "short" ? (
                <h2 style={styles.time}>{shortTime}</h2>
            ) : (
                <div style={styles.details}>
                    <p><b>Дата та час:</b> {fullDate}</p>
                    <p><b>Часовий пояс:</b> {timeData.timeZone}</p>
                </div>
            )}
            <button
                onClick={() => setViewMode(viewMode === "short" ? "full" : "short")}
                style={styles.button}
            >
                {viewMode === "short" ? "Розширений режим" : "Короткий режим"}
            </button>
        </div>
    );
}

const styles = {
    container: {
        textAlign: "center",
        padding: "30px",
        fontFamily: "Arial, sans-serif"
    },
    time: {
        fontSize: "3rem",
        margin: "20px 0"
    },
    details: {
        fontSize: "1.2rem",
        marginTop: "20px"
    },
    button: {
        marginTop: "20px",
        padding: "10px 20px",
        fontSize: "1rem",
        borderRadius: "8px",
        cursor: "pointer",
        backgroundColor: "#007bff",
        color: "white",
        border: "none"
    }
};
