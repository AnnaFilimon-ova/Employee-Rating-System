const API_BASE_URL = "https://employee-rating-system.onrender.com";
const AddEmployee = document.getElementById("add-employee");
const OldDiv = document.getElementById("old-div");
const FormForAdd = document.getElementById("form-for-add-employee");

//POST registration button
document.getElementById("submit-button-reg").addEventListener("click", async () => {
    try {
        const name = document.getElementById("name").value;
        const password = document.getElementById("password").value;

        const response = await fetch(`${API_BASE_URL}/manager`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, password })
        });

        const result = await response.text();

        if (!response.ok) {
            throw new Error(result || "Registration failed");
        }

        await Swal.fire({
            title: "Регистрация успешна!",
            icon: "success",
            confirmButtonText: "Продолжить",
            confirmButtonColor: "#6366f1"
        });

    } catch (error) {
        await Swal.fire({
            title: "Ошибка регистрации!",
            text: error.message,
            icon: "error",
            confirmButtonText: "Попробовать снова"
        });
    }
});

//POST login button
document.getElementById("submit-button-log").addEventListener("click", async () => {
    console.log("1. Button clicked");

    try {
        const name = document.getElementById("name").value;
        const password = document.getElementById("password").value;

        console.log("2. Sending request");

        const response = await fetch(`${API_BASE_URL}/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, password })
        });

        console.log("3. Status:", response.status);

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result || "Registration failed");
        }

        localStorage.setItem("userId", result.id);
        localStorage.setItem("userName", result.name);

        window.location.href = "MainPage.html";
        

    } catch (error) {
        await Swal.fire({
            title: "Ошибка входа!",
            text: error.message,
            icon: "error",
            confirmButtonText: "Попробовать снова"
        });
    }
});

