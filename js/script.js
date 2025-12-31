function togglePassword(id, icon) {
    const input = document.getElementById(id);

    if (input.type === "password") {
        input.type = "text";
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
    } else {
        input.type = "password";
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
    }
}

function setError(input, message) {
    const group = input.parentElement.parentElement.classList.contains("password-wrapper")
        ? input.parentElement.parentElement
        : input.parentElement;

    group.classList.add("error");
    group.classList.remove("success");

    const msg = group.querySelector(".error-msg");
    msg.textContent = message;
}

function setSuccess(input) {
    const group = input.parentElement.parentElement.classList.contains("password-wrapper")
        ? input.parentElement.parentElement
        : input.parentElement;

    group.classList.remove("error");
    group.classList.add("success");
}

function validEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function onlyLetters(text) {
    return /^[A-Za-z\s]+$/.test(text);
}

function strongPassword(pass) {
    return /^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(pass);
}

const signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const fullname = document.getElementById("fullname");
        const email = document.getElementById("email");
        const phone = document.getElementById("phone");
        const city = document.getElementById("city");
        const password = document.getElementById("password");
        const confirmPassword = document.getElementById("confirm-password");

        let valid = true;

        if (fullname.value.trim() === "") {
            setError(fullname, "Full name is required");
            valid = false;
        } else {
            setSuccess(fullname);
        }

        if (!validEmail(email.value.trim())) {
            setError(email, "Enter a valid email");
            valid = false;
        } else {
            setSuccess(email);
        }

        if (phone.value.trim().length !== 10) {
            setError(phone, "Phone must be exactly 10 digits");
            valid = false;
        } else {
            setSuccess(phone);
        }

        if (!onlyLetters(city.value.trim())) {
            setError(city, "City must contain only letters");
            valid = false;
        } else {
            setSuccess(city);
        }

        if (!strongPassword(password.value)) {
            setError(password, "Password must be 8+ chars with letters & numbers");
            valid = false;
        } else {
            setSuccess(password);
        }

        if (confirmPassword.value !== password.value) {
            setError(confirmPassword, "Passwords do not match");
            valid = false;
        } else {
            setSuccess(confirmPassword);
        }

        if (valid) {
            const user = {
                fullname: fullname.value,
                email: email.value,
                phone: phone.value,
                city: city.value,
                password: password.value
            };

            localStorage.setItem(email.value, JSON.stringify(user));
            alert("Signup successful!");
            window.location.href = "SignIn.html";
        }
    });
}

const signinForm = document.getElementById("signinForm");

if (signinForm) {
    signinForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = document.getElementById("login-email");
        const password = document.getElementById("login-password");

        let valid = true;

        if (!validEmail(email.value.trim())) {
            setError(email, "Enter a valid email");
            valid = false;
        } else {
            setSuccess(email);
        }

        if (password.value.trim() === "") {
            setError(password, "Password required");
            valid = false;
        } else {
            setSuccess(password);
        }

        if (valid) {
            const stored = localStorage.getItem(email.value);

            if (!stored) {
                setError(email, "No user found with this email");
                return;
            }

            const user = JSON.parse(stored);

            if (user.password === password.value) {
                alert("Login successful!");
                window.location.href = "travelapp.html";
            } else {
                setError(password, "Incorrect password");
            }
        }
    });
}
