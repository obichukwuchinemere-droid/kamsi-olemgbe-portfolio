
// =====================================
// KAMSI OLEMBGE - PORTFOLIO JAVASCRIPT
// =====================================


// MOBILE NAVIGATION
const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
    nav.classList.toggle("active");

    const isOpen = nav.classList.contains("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
});


// CLOSE MENU AFTER CLICKING A LINK
const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");

        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});


// CLOSE MENU WHEN CLICKING OUTSIDE
document.addEventListener("click", (event) => {
    if (
        !nav.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        nav.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    }
});


// SCROLL REVEAL ANIMATIONS
const revealElements = document.querySelectorAll(
    ".section-label, .section h2, .about-content, .work-card, .service-item, .contact p"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    observer.observe(element);
});


// HEADER SCROLL EFFECT
const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

});


// FOOTER CURRENT YEAR
const footerYear = document.querySelector(".footer p:last-child");

if (footerYear) {
    footerYear.textContent =
        `© ${new Date().getFullYear()} All Rights Reserved.`;
}


// =====================================
// PORTFOLIO PROJECT FILTERS
// =====================================

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".work-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Update active button
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        // Get selected category
        const selectedFilter = button.dataset.filter;

        // Show matching projects
        projectCards.forEach(card => {

            const projectCategory = card.dataset.category;

            if (
                selectedFilter === "all" ||
                selectedFilter === projectCategory
            ) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }

        });

    });

});


// =====================================
// INTERACTIVE PROJECT PREVIEW MODAL
// =====================================

const projectModal = document.getElementById("project-modal");
const modalClose = document.getElementById("modal-close");

const modalTitle = document.getElementById("modal-title");
const modalCategory = document.getElementById("modal-category");
const modalDescription = document.getElementById("modal-description");

const modalImage = document.getElementById("modal-image");
const modalVideo = document.getElementById("modal-video");

const projectDetails = {
    graphic: {
        title: "Visual Impact",
        category: "Graphic Design",
        description: "A creative graphic design project exploring typography, colour, composition and visual communication."
    },

    layout: {
        title: "Design in Frame",
        category: "Layout Design",
        description: "An editorial layout project focused on structure, visual hierarchy, balance and creative presentation."
    },

    visual: {
        title: "Beyond Ordinary",
        category: "Visual Expression",
        description: "An artistic experiment exploring imagination, creative expression and visual storytelling."
    },

    video: {
        title: "Motion Matters",
        category: "Video Editing",
        description: "A video editing project showcasing motion, storytelling, transitions and creative video production."
    }
};


// OPEN PROJECT PREVIEW
projectCards.forEach(card => {

    card.addEventListener("click", (event) => {

        // Don't open modal when someone clicks video controls
        if (event.target.closest("video")) return;

        const category = card.dataset.category;
        const details = projectDetails[category];

        if (!details) return;

        modalTitle.textContent = details.title;
        modalCategory.textContent = details.category;
        modalDescription.textContent = details.description;

        // Reset previous media
        modalVideo.pause();
        modalVideo.removeAttribute("src");
        modalVideo.load();

        modalImage.removeAttribute("src");

        const image = card.querySelector(".work-media img");
        const video = card.querySelector(".work-media video");

        if (video) {

            modalImage.style.display = "none";
            modalVideo.style.display = "block";

            const videoSource = video.querySelector("source");

            if (videoSource) {
                modalVideo.src = videoSource.src;
            }

            modalVideo.load();

        } else if (image) {

            modalVideo.style.display = "none";
            modalImage.style.display = "block";

            modalImage.src = image.src;
            modalImage.alt = details.title;

        }

        projectModal.classList.add("active");
        document.body.style.overflow = "hidden";

    });

});


// CLOSE PROJECT PREVIEW
function closeProjectModal() {

    projectModal.classList.remove("active");

    modalVideo.pause();
    modalVideo.removeAttribute("src");
    modalVideo.load();

    document.body.style.overflow = "";

}


// CLOSE BUTTON
modalClose.addEventListener("click", closeProjectModal);


// CLOSE WHEN CLICKING OUTSIDE
projectModal.addEventListener("click", (event) => {

    if (event.target === projectModal) {
        closeProjectModal();
    }

});


// CLOSE WITH ESCAPE KEY
document.addEventListener("keydown", (event) => {

    if (
        event.key === "Escape" &&
        projectModal.classList.contains("active")
    ) {
        closeProjectModal();
    }

});
