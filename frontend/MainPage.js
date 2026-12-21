const API_BASE_URL = "http://127.0.0.1:8000";
const AddEmployee = document.getElementById("add-employee");
const CancelForm = document.getElementById("employee-cancel-form-btn");
const CancelFormEdit = document.getElementById("employee-cancel-form-btn-edit");
const OldDiv = document.getElementById("old-div");
const FormForAdd = document.getElementById("form-for-add-employee");
const FormForEdit = document.getElementById("form-for-edit-employee");
const stars = document.querySelectorAll(".rating-star");
const rateInput = document.getElementById("employee-rate");
const EmployeeList = document.getElementById("employee-list");

let selectedRate = 0;
let userId = null;

//Manager
async function getUserId(){
    userId = Number(localStorage.getItem("userId"));
    if (!userId || Number.isNaN(userId)){
        window.location.href = "WelcomePage.html";
        return false;
    }
    console.log("User ID: ", userId);
    return true;
}

document.addEventListener("DOMContentLoaded", async () => {
    const isLogegedIn = await getUserId();
    if (isLogegedIn) {
        await LoadEmployees();
    }
});

//Add-employee button
AddEmployee.addEventListener("click",  () => {
    OldDiv.hidden = true;
    FormForAdd.hidden = false;
    FormForEdit.hidden = true;
});

//POST add-employee button
document.getElementById("employee-add-form-btn").addEventListener("click", async () => {
    try {
        if (userId === null) {
            throw new Error("Manager ID is not available");
        }
        const name = document.getElementById("employee-name").value.trim();
        const post = document.getElementById("employee-post").value.trim();
        const rate = Number(rateInput.value);

        if (!name || !post || rate < 1 || rate > 5) {
            alert("Please fill in all fields");
            return;
        }

        const response = await fetch(`${API_BASE_URL}/employer`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, post, rate, user_id: userId })
        });

        const result = await response.text();

        if (!response.ok) {
            throw new Error(result || "Creation failed");
        }
        await LoadEmployees();

        document.getElementById("employee-name").value = "";
        document.getElementById("employee-post").value = "";

        selectedRate = 0;
        rateInput.value = "";
        
        stars.forEach(star => {
            star.classList.remove("active");
        });

        OldDiv.hidden = false;
        FormForAdd.hidden = true;
        FormForEdit.hidden = true;

    } catch (error) {
        console.error(error);
    }
});

//Cancel form button
CancelForm.addEventListener("click",  () => {
    OldDiv.hidden = false;
    FormForAdd.hidden = true;
    FormForEdit.hidden = true;
});

CancelFormEdit.addEventListener("click",  () => {
    OldDiv.hidden = false;
    FormForAdd.hidden = true;
    FormForEdit.hidden = true;
});

//Stars
stars.forEach(star => {
    star.addEventListener("click", () => {
        selectedRate = Number(star.dataset.rate);
        rateInput.value = selectedRate;
        stars.forEach(item => {
            const rate = Number(item.dataset.rate);
            item.classList.toggle("active", rate <= selectedRate);
        });
    });
});

//GET employees
async function LoadEmployees(){
    if (!EmployeeList || userId === null) return;

    try {
        const response = await fetch(`${API_BASE_URL}/employers?user_id=${userId}`);
        if (!response.ok) {
            throw new Error(error);
        }

        const employees = await response.json();

        EmployeeList.innerHTML = "";
        employees.forEach(employee => {
            const card = document.createElement("div");
            card.classList.add("employee-card");

            const name = document.createElement("h3");
            name.textContent = employee.name;

            const rating = document.createElement("h3");
            rating.textContent = employee.rate;

            card.append(name, rating);

            card.addEventListener("click", () => {
                    OldDiv.hidden = true;
                    FormForAdd.hidden = true;
                    FormForEdit.hidden = false;
            })
            EmployeeList.appendChild(card);
        });
    } catch (error) {
        console.error(error);
    }
}


