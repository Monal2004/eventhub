
function toggleMenu() {

    document.getElementById("navLinks")
        .classList.toggle("show");

}

const eventData = [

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

function loadDashboard() {

    const registrations = JSON.parse(
        localStorage.getItem("eventhubRegistrations") || "[]"
    );

    const totalEvents = eventData.length;

    const totalRegistrations = registrations.filter(
        item => item.status !== "Cancelled"
    ).length;

    const technicalEvents = eventData.filter(
        item => item.category === "Technical Workshop"
    ).length;

    const culturalEvents = eventData.filter(
        item => item.category === "Cultural Event"
    ).length;

    const cancelledRegistrations = registrations.filter(
        item => item.status === "Cancelled"
    ).length;

    document.getElementById("totalEvents").textContent =
        totalEvents;

    document.getElementById("totalRegistrations").textContent =
        totalRegistrations;

    document.getElementById("technicalEvents").textContent =
        technicalEvents;

    document.getElementById("culturalEvents").textContent =
        culturalEvents;

    document.getElementById("cancelledRegistrations").textContent =
        cancelledRegistrations;

    displayRegistrations(registrations);

}

function displayRegistrations(registrations) {

    const table = document.getElementById("registrationTable");

    const empty = document.getElementById("emptyRegistrations");

    if (!table) return;

    empty.hidden = registrations.length !== 0;

    if (registrations.length === 0) {

        table.innerHTML = "";

        return;

    }

    table.innerHTML = registrations.map(item => `

        <tr>

            <td>${escapeHTML(item.id)}</td>

            <td>${escapeHTML(item.name)}</td>

            <td>${escapeHTML(item.email)}</td>

            <td>${escapeHTML(item.event)}</td>

            <td>
                ${new Date(item.date).toLocaleDateString("en-IN")}
            </td>

            <td>

                <span class="status ${
                    item.status === "Cancelled"
                    ? "cancelled"
                    : "confirmed"
                }">

                    ${escapeHTML(item.status)}

                </span>

            </td>

            <td class="action-cell">

                <button
                    class="table-btn"
                    onclick="viewRegistration('${item.id}')"
                >
                    View
                </button>

                ${
                    item.status !== "Cancelled"
                    ? `
                        <button
                            class="table-btn danger"
                            onclick="cancelRegistration('${item.id}')"
                        >
                            Cancel
                        </button>
                    `
                    : ""
                }

            </td>

        </tr>

    `).join("");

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

function viewRegistration(id) {

    const registrations = JSON.parse(
        localStorage.getItem("eventhubRegistrations") || "[]"
    );

    const item = registrations.find(
        reg => reg.id === id
    );

    if (!item) return;

    const panel = document.getElementById("registrationDetails");

    panel.innerHTML = `

        <h3>Registration Details</h3>

        <p>
            <strong>Registration ID:</strong>
            ${escapeHTML(item.id)}
        </p>

        <p>
            <strong>Name:</strong>
            ${escapeHTML(item.name)}
        </p>

        <p>
            <strong>Email:</strong>
            ${escapeHTML(item.email)}
        </p>

        <p>
            <strong>Mobile:</strong>
            ${escapeHTML(item.mobile)}
        </p>

        <p>
            <strong>Gender:</strong>
            ${escapeHTML(item.gender)}
        </p>

        <p>
            <strong>Department:</strong>
            ${escapeHTML(item.department)}
        </p>

        <p>
            <strong>Year:</strong>
            ${escapeHTML(item.year)}
        </p>

        <p>
            <strong>Event:</strong>
            ${escapeHTML(item.event)}
        </p>

        <p>
            <strong>Interests:</strong>
            ${escapeHTML(item.interests.join(", "))}
        </p>

        <p>
            <strong>Comments:</strong>
            ${escapeHTML(item.comments || "None")}
        </p>

        <p>
            <strong>Status:</strong>
            ${escapeHTML(item.status)}
        </p>

    `;

    panel.hidden = false;

    panel.scrollIntoView({

        behavior: "smooth",
        block: "nearest"

    });

}

function cancelRegistration(id) {

    const confirmCancel = confirm(
        "Are you sure you want to cancel this registration?"
    );

    if (!confirmCancel) {

        return;

    }

    const registrations = JSON.parse(
        localStorage.getItem("eventhubRegistrations") || "[]"
    );

    const item = registrations.find(
        reg => reg.id === id
    );

    if (item && item.status !== "Cancelled") {

        item.status = "Cancelled";

        localStorage.setItem(
            "eventhubRegistrations",
            JSON.stringify(registrations)
        );

        loadDashboard();

        alert("Registration cancelled successfully.");

    }

}

document.addEventListener("DOMContentLoaded", () => {

    loadDashboard();

});
