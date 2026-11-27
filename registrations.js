
function toggleMenu() {

    document.getElementById("navLinks")
        .classList.toggle("show");

}

const eventList = [

    {
        name: "Web Development Bootcamp",
        category: "Technical Workshop"
    },

    {
        name: "Future of Artificial Intelligence",
        category: "Seminar"
    },

    {
        name: "CodeSprint 2026",
        category: "Coding Competition"
    },

    {
        name: "Campus Cultural Fest",
        category: "Cultural Event"
    },

    {
        name: "Career Launchpad",
        category: "Career Development"
    },

    {
        name: "Python for Beginners",
        category: "Technical Workshop"
    }

];

function loadEventOptions() {

    const eventSelect = document.getElementById("selectedEvent");

    if (!eventSelect) return;

    eventList.forEach(event => {

        const option = document.createElement("option");

        option.value = event.name;

        option.textContent = event.name;

        eventSelect.appendChild(option);

    });

}

function showError(id, message) {

    document.getElementById(id).textContent = message;

}

function clearErrors() {

    const errors = document.querySelectorAll(".error");

    errors.forEach(error => {

        error.textContent = "";

    });

}

function submitRegistration(event) {

    event.preventDefault();

    clearErrors();

    const name = document.getElementById("fullName").value.trim();

    const email = document.getElementById("email").value.trim();

    const mobile = document.getElementById("mobile").value.trim();

    const gender = document.querySelector(
        'input[name="gender"]:checked'
    );

    const department = document.getElementById("department").value;

    const year = document.getElementById("year").value;

    const selectedEvent = document.getElementById("selectedEvent").value;

    const comments = document.getElementById("comments").value.trim();

    const interests = document.querySelectorAll(
        'input[name="interest"]:checked'
    );

    const selectedInterests = [];

    interests.forEach(item => {

        selectedInterests.push(item.value);

    });

    let isValid = true;

    if (name === "") {

        showError("nameError", "Name is required.");

        isValid = false;

    }

    else if (name.length < 3) {

        showError("nameError", "Name must contain at least 3 characters.");

        isValid = false;

    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {

        showError("emailError", "Email is required.");

        isValid = false;

    }

    else if (!emailPattern.test(email)) {

        showError("emailError", "Enter a valid email address.");

        isValid = false;

    }

    const mobilePattern = /^[0-9]{10}$/;

    if (mobile === "") {

        showError("mobileError", "Mobile number is required.");

        isValid = false;

    }

    else if (!mobilePattern.test(mobile)) {

        showError("mobileError", "Enter exactly 10 digits.");

        isValid = false;

    }

    if (!gender) {

        showError("genderError", "Please select your gender.");

        isValid = false;

    }

    if (department === "") {

        showError("departmentError", "Please select your department.");

        isValid = false;

    }

    if (year === "") {

        showError("yearError", "Please select your year.");

        isValid = false;

    }

    if (selectedEvent === "") {

        showError("eventError", "Please select an event.");

        isValid = false;

    }

    if (selectedInterests.length === 0) {

        showError("interestError", "Select at least one interest.");

        isValid = false;

    }

    if (!isValid) {

        return;

    }

    const registrationId = "EH-" +
        Date.now().toString().slice(-8);

    const registration = {

        id: registrationId,

        name: name,

        email: email,

        mobile: mobile,

        gender: gender.value,

        department: department,

        year: year,

        event: selectedEvent,

        interests: selectedInterests,

        comments: comments,

        date: new Date().toISOString(),

        status: "Confirmed"

    };

    let registrations = JSON.parse(

        localStorage.getItem("eventhubRegistrations") || "[]"

    );

    registrations.push(registration);

    localStorage.setItem(

        "eventhubRegistrations",

        JSON.stringify(registrations)

    );

    const successMessage = document.getElementById("successMessage");

    successMessage.innerHTML = `

        <h3>Registration Successful!</h3>

        <p>Thank you, ${escapeHTML(name)}.</p>

        <p>Your registration ID is:</p>

        <h3>${registrationId}</h3>

        <p>Event: ${escapeHTML(selectedEvent)}</p>

    `;

    successMessage.hidden = false;

    document.getElementById("registrationForm").reset();

    successMessage.scrollIntoView({

        behavior: "smooth",

        block: "center"

    });

}

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => ({

        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"

    })[character]);

}

document.addEventListener("DOMContentLoaded", () => {

    loadEventOptions();

});

