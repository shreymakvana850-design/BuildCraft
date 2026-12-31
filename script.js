
// Project Category Filtering

const filterButtons = document.querySelectorAll(".filter-btn");
const projectItems = document.querySelectorAll(".project-item");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        // Remove active class
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const filter = button.dataset.filter;

        projectItems.forEach(project => {
            const category = project.dataset.category;

            if (filter === "all" || filter === category) {
                project.style.display = "block";
            } else {
                project.style.display = "none";
            }
        });
    });
});


// Contact Form

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value;

    if (!name || !email || !phone || !service) {
        showMessage("Please fill all required fields.", "red");
        return;
    }

    showMessage(
        `Thank you ${name}! Your ${service} enquiry has been received.`,
        "green"
    );

    contactForm.reset();
});


// Display Form Message

function showMessage(message, color) {
    formMessage.style.color = color;
    formMessage.innerText = message;
}
