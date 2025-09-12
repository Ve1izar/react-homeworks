import React, { useState } from "react";

function RegisterForm() {
    const [form, setForm] = useState({
        nickname: "",
        email: "",
        gender: "",
        age: ""
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const validate = () => {
        const newErrors = {};

        if (!form.nickname || form.nickname.length < 3) {
            newErrors.nickname = "Нікнейм повинен містити щонайменше 3 символи";
        }

        if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) {
            newErrors.email = "Введіть коректну електронну адресу";
        }

        if (!form.gender) {
            newErrors.gender = "Оберіть стать";
        }

        if (!form.age || isNaN(form.age) || form.age < 12) {
            newErrors.age = "Вік має бути числом, не менше 12";
        }

        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
        } else {
            setErrors({});
            alert(`Реєстрація успішна!\n${JSON.stringify(form, null, 2)}`);
            // тут можна відправити дані на сервер
        }
    };

    return (
        <form onSubmit={handleSubmit} style={styles.form}>
            <h2>Форма реєстрації</h2>

            <label>Нікнейм:</label>
            <input
                type="text"
                name="nickname"
                value={form.nickname}
                onChange={handleChange}
            />
            {errors.nickname && <p style={styles.error}>{errors.nickname}</p>}

            <label>Email:</label>
            <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
            />
            {errors.email && <p style={styles.error}>{errors.email}</p>}

            <label>Стать:</label>
            <select name="gender" value={form.gender} onChange={handleChange}>
                <option value="">-- Оберіть стать --</option>
                <option value="male">Чоловіча</option>
                <option value="female">Жіноча</option>
            </select>
            {errors.gender && <p style={styles.error}>{errors.gender}</p>}

            <label>Вік:</label>
            <input
                type="number"
                name="age"
                value={form.age}
                onChange={handleChange}
            />
            {errors.age && <p style={styles.error}>{errors.age}</p>}

            <button type="submit" style={styles.button}>Зареєструватися</button>
        </form>
    );
}

const styles = {
    form: {
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        maxWidth: "400px",
        margin: "20px auto",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "10px",
        backgroundColor: "#f9f9f9"
    },
    error: {
        color: "red",
        fontSize: "0.9em",
        margin: "0"
    },
    button: {
        padding: "10px",
        backgroundColor: "#007bff",
        color: "white",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer"
    }
};

export default RegisterForm;
