// Modal elements
const modal = document.getElementById("projectModal");
const modalImg = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDescription");
const closeBtn = document.querySelector(".close-btn");

// All "View Project" buttons
const projectButtons = document.querySelectorAll(".project-btn");

// Add event listener to each button
projectButtons.forEach(button => {
    button.addEventListener("click", function (e) {
        const card = e.target.closest(".project-card");

        const imgSrc = card.querySelector(".project-img").src;
        const title = card.querySelector("h3").innerText;
        const desc = card.querySelector("p").innerText;

        modalImg.src = imgSrc;
        modalTitle.innerText = title;
        modalDesc.innerText = desc;

        modal.style.display = "block";
    });
});

// Close modal on close button click
closeBtn.addEventListener("click", function () {
    modal.style.display = "none";
});

// Close modal when clicking outside the content
window.addEventListener("click", function (e) {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});
