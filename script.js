/* =========================
   PASSWORD TOGGLES
========================= */
function togglePassword() {
    const p = document.getElementById("loginPassword");
    if (p) p.type = p.type === "password" ? "text" : "password";
}

function toggleRegisterPassword() {
    const p = document.getElementById("regPassword");
    if (p) p.type = p.type === "password" ? "text" : "password";
}

function toggleConfirmPassword() {
    const p = document.getElementById("regConfirmPassword");
    if (p) p.type = p.type === "password" ? "text" : "password";
}

/* =========================
   DUMMY AJAX FUNCTION
========================= */
function fakeEmailCheck(email, callback) {
    setTimeout(() => {
        if (email.toLowerCase() === "test@gmail.com") {
            callback(false); // exists
        } else {
            callback(true); // available
        }
    }, 1000);
}

/* =========================
   LOGIN WITH AJAX
========================= */
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value.trim();

        if (!email || !password) {
            alert("Please fill all fields");
            return;
        }

        // dummy ajax login
        fakeEmailCheck(email, function () {
            alert("Login successful");
            window.location.href = "dashboard.html";
        });
    });
}

/* =========================
   REGISTER WITH AJAX
========================= */
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("regName").value.trim();
        const email = document.getElementById("regEmail").value.trim();
        const password = document.getElementById("regPassword").value;
        const confirm = document.getElementById("regConfirmPassword").value;

        if (!name || !email || !password || !confirm) {
            alert("Please fill all fields");
            return;
        }

        if (password !== confirm) {
            alert("Passwords do not match");
            return;
        }

        // dummy ajax register
        fakeEmailCheck(email, function (available) {
            if (!available) {
                alert("Email already exists");
            } else {
                alert("Registration successful");
                window.location.href = "index.html";
            }
        });
    });
}
