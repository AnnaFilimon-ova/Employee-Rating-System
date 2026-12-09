const API_BASE_URL = "http://127.0.0.1:8000";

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

        const result = await response.text();

        if (!response.ok) {
            throw new Error(result || "Registration failed");
        }

        await Swal.fire({
            title: "Вход успешен!",
            icon: "success",
            confirmButtonText: "Продолжить",
            confirmButtonColor: "#6366f1"
        });

    } catch (error) {
        await Swal.fire({
            title: "Ошибка входа!",
            text: error.message,
            icon: "error",
            confirmButtonText: "Попробовать снова"
        });
    }
});

//
// //GET users
// async function getUsers() {
//     try {
//         const response = await fetch(API_BASE_URL);
//
//         if (!response.ok) {
//             throw new Error("Failed to get users");
//         }
//
//         const users = await response.json();
//         console.log(users);
//         return users;
//     } catch (error) {
//         console.log(error);
//     }
// }
//
// //POST users
// async function postUser(name) {
//     try {
//         const response = await fetch(API_BASE_URL, {
//             method: "POST",
//             headers: {
//                 "Content-Type": "application/json",
//             },
//             body: JSON.stringify({
//                 name: name,
//             })
//         });
//
//         if (!response.ok) {
//             throw new Error("Failed to post user");
//         }
//
//         const result = await response.json();
//         console.log(result);
//         return result;
//     } catch (error) {
//         console.log(error);
//     }
// }

// // Set this to the address where your FastAPI app is running.
// const API_BASE_URL = "http://127.0.0.1:8000";
//
// // Change these paths to match the routes in your FastAPI project.
// const API_ENDPOINTS = {
//   login: "/login",
//   //signup: "/signup"
// };
//
// const form = document.querySelector("#auth-form");
// const loginTab = document.querySelector("#login-tab");
// const signupTab = document.querySelector("#signup-tab");
// const nameField = document.querySelector("#name-field");
// const nameInput = document.querySelector("#name");
// const emailInput = document.querySelector("#email");
// const passwordInput = document.querySelector("#password");
// const submitButton = document.querySelector("#submit-button");
// const authTitle = document.querySelector("#auth-title");
// const authDescription = document.querySelector("#auth-description");
// const message = document.querySelector("#form-message");
// const togglePassword = document.querySelector("#toggle-password");
//
// let currentMode = "login";
//
// function setMode(mode) {
//   currentMode = mode;
//   const isSignup = mode === "signup";
//
//   loginTab.classList.toggle("active", !isSignup);
//   signupTab.classList.toggle("active", isSignup);
//   loginTab.setAttribute("aria-selected", String(!isSignup));
//   signupTab.setAttribute("aria-selected", String(isSignup));
//
//   nameField.hidden = !isSignup;
//   nameInput.required = isSignup;
//   passwordInput.autocomplete = isSignup ? "new-password" : "current-password";
//
//   authTitle.textContent = isSignup ? "Create an account" : "Welcome back";
//   authDescription.textContent = isSignup
//     ? "Join the community and share your experience."
//     : "Log in to continue to your account.";
//   submitButton.querySelector("span").textContent = isSignup ? "Create account" : "Log in";
//   message.textContent = "";
//   message.className = "form-message";
// }
//
// loginTab.addEventListener("click", () => setMode("login"));
// signupTab.addEventListener("click", () => setMode("signup"));
//
// togglePassword.addEventListener("click", () => {
//   const isPassword = passwordInput.type === "password";
//   passwordInput.type = isPassword ? "text" : "password";
//   togglePassword.textContent = isPassword ? "Hide" : "Show";
// });
//
// function showMessage(text, type) {
//   message.textContent = text;
//   message.className = `form-message ${type}`;
// }
//
// form.addEventListener("submit", async (event) => {
//   event.preventDefault();
//   message.textContent = "";
//
//   if (!form.reportValidity()) return;
//
//   const payload = {
//     email: emailInput.value.trim(),
//     password: passwordInput.value
//   };
//
//   if (currentMode === "signup") {
//     payload.name = nameInput.value.trim();
//   }
//
//   const endpoint = currentMode === "login"
//     ? API_ENDPOINTS.login
//     : API_ENDPOINTS.signup;
//
//   submitButton.disabled = true;
//   submitButton.querySelector("span").textContent = "Please wait...";
//
//   try {
//     const response = await fetch(`${API_BASE_URL}${endpoint}`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(payload)
//     });
//
//     // The backend may return JSON with a message or an access token.
//     const data = await response.json().catch(() => ({}));
//
//     if (!response.ok) {
//       throw new Error(data.detail || data.message || "Something went wrong. Please try again.");
//     }
//
//     showMessage(
//       data.message || (currentMode === "login" ? "You are logged in." : "Your account has been created."),
//       "success"
//     );
//
//     // If your API returns a token, store it and use it in later requests.
//     if (data.access_token) {
//       sessionStorage.setItem("access_token", data.access_token);
//     }
//
//     // Add your redirect here after successful authentication, for example:
//     // window.location.href = "dashboard.html";
//   } catch (error) {
//     showMessage(
//       error instanceof TypeError
//         ? "Cannot connect to the API. Check that FastAPI is running and the URL is correct."
//         : error.message,
//       "error"
//     );
//   } finally {
//     submitButton.disabled = false;
//     submitButton.querySelector("span").textContent =
//       currentMode === "login" ? "Log in" : "Create account";
//   }
// });
//
// // Demo profile content. Later, replace these values with data fetched from FastAPI.
// function renderEmployer(employer) {
//   document.querySelector("#employer-name").textContent = employer.name;
//   document.querySelector("#employer-profession").textContent = employer.profession;
//   document.querySelector("#review-date").textContent = employer.date;
//   document.querySelector("#rating-number").textContent = Number(employer.rating).toFixed(1);
//   document.querySelector("#company-avatar").textContent =
//     employer.name.trim().charAt(0).toUpperCase();
//
//   const roundedRating = Math.round(Number(employer.rating));
//   const stars = "★".repeat(roundedRating) + "★".repeat(5 - roundedRating);
//   const starsElement = document.querySelector("#rating-stars");
//   starsElement.textContent = stars;
//   starsElement.setAttribute("aria-label", `${employer.rating} out of 5 stars`);
// }
//
// // Example data to show the layout before the backend is connected.
// renderEmployer({
//   name: "Northstar Studio",
//   profession: "Design & Technology",
//   date: "16 Nov 2026",
//   rating: 4
// });
//
// // Example for later:
// // async function loadEmployer(id) {
// //   const response = await fetch(`${API_BASE_URL}/employers/${id}`);
// //   if (!response.ok) throw new Error("Could not load employer");
// //   const employer = await response.json();
// //   renderEmployer(employer);
// // }
