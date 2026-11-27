
const events = [

    {
        id: 1,
        name: "Web Development Bootcamp",
        category: "Technical Workshop",
        date: "2026-12-10",
        venue: "Computer Lab",
        fee: 150,
        description: "A hands-on workshop covering HTML, CSS and JavaScript. Build a small responsive website with guidance from mentors."
    },

    {
        id: 2,
        name: "Future of Artificial Intelligence",
        category: "Seminar",
        date: "2026-12-14",
        venue: "Main Auditorium",
        fee: 0,
        description: "Explore current AI applications, emerging opportunities and the impact of intelligent technologies."
    },

    {
        id: 3,
        name: "CodeSprint 2026",
        category: "Coding Competition",
        date: "2026-12-18",
        venue: "Innovation Hub",
        fee: 100,
        description: "Team up, solve programming challenges and test your problem-solving skills in this coding competition."
    },

    {
        id: 4,
        name: "Campus Cultural Fest",
        category: "Cultural Event",
        date: "2026-12-22",
        venue: "College Ground",
        fee: 50,
        description: "Celebrate campus creativity with music, dance, art and performances by students."
    },

    {
        id: 5,
        name: "Career Launchpad",
        category: "Career Development",
        date: "2027-01-05",
        venue: "Seminar Hall",
        fee: 0,
        description: "Learn resume preparation, interview skills and career planning from experienced speakers."
    },

    {
        id: 6,
        name: "Python for Beginners",
        category: "Technical Workshop",
        date: "2027-01-12",
        venue: "Programming Lab",
        fee: 200,
        description: "Understand Python fundamentals through simple examples and practical exercises."
    }

];


function toggleMenu() {

    document.getElementById("navLinks")
        .classList.toggle("show");

}


function formatDate(dateString) {

    return new Date(dateString + "T00:00:00")
        .toLocaleDateString("en-IN", {

            day: "numeric",
            month: "short",
            year: "numeric"

        });

}

function createEventCard(event) {

    return `

        <article class="event-card">

            <div class="event-card-top">

                <span class="category-tag">
                    ${event.category}
                </span>

                <span class="event-date">
                    ${formatDate(event.date)}
                </span>

            </div>


            <h3>
                ${event.name}
            </h3>


            <p>
                ${event.description}
            </p>


            <div class="event-meta">

                <span>
                    📍 ${event.venue}
                </span>

                <strong>
                    ${event.fee === 0 ? "Free" : "₹" + event.fee}
                </strong>

            </div>


            <div class="card-actions">

                <button
                    class="btn btn-small btn-light"
                    onclick="viewEvent(${event.id})"
                >
                    View Details
                </button>


                <a
                    class="btn btn-small btn-primary"
                    href="registration.html?event=${event.id}"
                >
                    Register Now
                </a>

            </div>

        </article>

    `;

}


function renderHomeEvents() {

    const container = document.getElementById("homeEventList");

    if (container) {

        container.innerHTML = events
            .slice(0, 3)
            .map(createEventCard)
            .join("");

    }

}



function renderEvents(list = events) {

    const container = document.getElementById("eventList");

    if (!container) return;

    container.innerHTML = list
        .map(createEventCard)
        .join("");


    

    document.getElementById("noEvents").hidden =
        list.length !== 0;

}



function filterEvents() {

   

    const searchValue = document
        .getElementById("searchInput")
        .value.toLowerCase()
        .trim();


  

    const categoryValue = document
        .getElementById("categoryFilter")
        .value;


  

    const filteredEvents = events.filter(event => {

        const matchesName = event.name
            .toLowerCase()
            .includes(searchValue);


        const matchesCategory =
            categoryValue === "All" ||
            event.category === categoryValue;


        return matchesName && matchesCategory;

    });

    renderEvents(filteredEvents);

}




function viewEvent(id) {


    const event = events.find(item => item.id === id);

    if (!event) return;

    document.getElementById("modalDetails").innerHTML = `

        <span class="category-tag">
            ${event.category}
        </span>

        <h2>
            ${event.name}
        </h2>

        <p>
            ${event.description}
        </p>

        <p>
            <strong>Date:</strong>
            ${formatDate(event.date)}
        </p>

        <p>
            <strong>Venue:</strong>
            ${event.venue}
        </p>

        <p>
            <strong>Registration Fee:</strong>
            ${event.fee === 0 ? "Free" : "₹" + event.fee}
        </p>

        <a
            class="btn btn-primary"
            href="registration.html?event=${event.id}"
        >
            Register for this event
        </a>

    `;


    const modal = document.getElementById("eventModal");

    modal.classList.add("open");

    modal.setAttribute("aria-hidden", "false");

}




function closeEventModal() {

    const modal = document.getElementById("eventModal");

    if (!modal) return;

    modal.classList.remove("open");

    modal.setAttribute("aria-hidden", "true");

}




document.addEventListener("DOMContentLoaded", () => {

    

    renderHomeEvents();


  

    renderEvents();


  

    const modal = document.getElementById("eventModal");

    if (modal) {

        modal.addEventListener("click", event => {

            if (event.target === modal) {

                closeEventModal();

            }

        });

    }

});
