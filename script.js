/* =========================================
   MOBILE MENU
========================================= */

const menuBtn = document.getElementById("menuBtn");
const nav = document.querySelector(".nav");

let mobileMenuOpen = false;

menuBtn.addEventListener("click", () => {

    mobileMenuOpen = !mobileMenuOpen;

    if (mobileMenuOpen) {

        nav.style.display = "flex";

        nav.style.position = "absolute";

        nav.style.top = "76px";

        nav.style.left = "15px";

        nav.style.right = "15px";

        nav.style.padding = "25px";

        nav.style.flexDirection = "column";

        nav.style.gap = "20px";

        nav.style.background = "#1c1c1b";

        nav.style.borderRadius = "15px";

        nav.style.margin = "0";

        nav.style.boxShadow =
            "0 20px 50px rgba(0,0,0,.25)";

        menuBtn.innerHTML =
            '<i class="fa-solid fa-xmark"></i>';

    } else {

        nav.removeAttribute("style");

        menuBtn.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

    }

});


/* =========================================
   CLOSE MOBILE MENU WHEN CLICKING LINK
========================================= */

document.querySelectorAll(".nav a").forEach(link => {

    link.addEventListener("click", () => {

        if (window.innerWidth <= 900) {

            nav.removeAttribute("style");

            mobileMenuOpen = false;

            menuBtn.innerHTML =
                '<i class="fa-solid fa-bars"></i>';

        }

    });

});


/* =========================================
   SEARCH
========================================= */

const searchBtn =
    document.getElementById("searchBtn");

const searchOverlay =
    document.getElementById("searchOverlay");

const closeSearch =
    document.getElementById("closeSearch");

const searchInput =
    document.getElementById("searchInput");


searchBtn.addEventListener("click", () => {

    searchOverlay.classList.add("show");

    setTimeout(() => {

        searchInput.focus();

    }, 300);

});


closeSearch.addEventListener("click", () => {

    searchOverlay.classList.remove("show");

});


searchOverlay.addEventListener("click", event => {

    if (event.target === searchOverlay) {

        searchOverlay.classList.remove("show");

    }

});


document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        searchOverlay.classList.remove("show");

        recipeModal.classList.remove("show");

    }

});


/* =========================================
   SEARCH RECIPE CARDS
========================================= */

searchInput.addEventListener("input", () => {

    const query =
        searchInput.value
            .toLowerCase()
            .trim();

    const cards =
        document.querySelectorAll(".recipe-card");

    cards.forEach(card => {

        const title =
            card.querySelector("h3")
                .textContent
                .toLowerCase();

        const description =
            card.querySelector("p")
                .textContent
                .toLowerCase();

        if (
            title.includes(query) ||
            description.includes(query)
        ) {

            card.style.display = "";

        } else {

            card.style.display = "none";

        }

    });

});


/* =========================================
   BOOKMARK BUTTON
========================================= */

document.querySelectorAll(".save-btn").forEach(button => {

    button.addEventListener("click", event => {

        event.preventDefault();

        const icon =
            button.querySelector("i");

        const saved =
            button.classList.toggle("saved");

        if (saved) {

            icon.classList.remove(
                "fa-regular"
            );

            icon.classList.add(
                "fa-solid"
            );

            button.style.background =
                "#ff9f1c";

            button.style.color =
                "#fff";

        } else {

            icon.classList.remove(
                "fa-solid"
            );

            icon.classList.add(
                "fa-regular"
            );

            button.style.background =
                "";

            button.style.color =
                "";

        }

    });

});


/* =========================================
   RECIPE MODAL
========================================= */

const recipeModal =
    document.getElementById("recipeModal");

const modalClose =
    document.getElementById("modalClose");

const modalImage =
    document.getElementById("modalImage");

const modalTitle =
    document.getElementById("modalTitle");

const modalCategory =
    document.getElementById("modalCategory");

const modalDescription =
    document.getElementById("modalDescription");


document.querySelectorAll(".recipe-card").forEach(card => {

    card.addEventListener("click", event => {

        if (
            event.target.closest(".save-btn")
        ) {
            return;
        }

        const image =
            card.querySelector(".recipe-image img");

        const title =
            card.querySelector("h3");

        const description =
            card.querySelector("p");

        const category =
            card.querySelector(".category-tag");


        modalImage.src =
            image.src;

        modalImage.alt =
            image.alt;

        modalTitle.textContent =
            title.textContent;

        modalDescription.textContent =
            description.textContent;

        modalCategory.textContent =
            category.textContent.toUpperCase();


        recipeModal.classList.add("show");

        document.body.style.overflow =
            "hidden";

    });

});


modalClose.addEventListener("click", closeModal);


recipeModal.addEventListener("click", event => {

    if (event.target === recipeModal) {

        closeModal();

    }

});


function closeModal() {

    recipeModal.classList.remove("show");

    document.body.style.overflow = "";

}


/* =========================================
   NEWSLETTER
========================================= */

const newsletterForm =
    document.querySelector(".newsletter-form");

newsletterForm.addEventListener("submit", event => {

    event.preventDefault();

    const input =
        newsletterForm.querySelector("input");

    const button =
        newsletterForm.querySelector("button");

    if (!input.value.trim()) {
        return;
    }

    button.innerHTML =
        'Subscribed <i class="fa-solid fa-check"></i>';

    input.value = "";

    setTimeout(() => {

        button.innerHTML =
            'Subscribe <i class="fa-solid fa-arrow-right"></i>';

    }, 3000);

});


/* =========================================
   SCROLL REVEAL
========================================= */

const revealElements =
    document.querySelectorAll(
        ".recipe-card, .category-card, .story-image, .story-content"
    );


const observer =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: .12
        }
    );


revealElements.forEach(element => {

    observer.observe(element);

});


/* =========================================
   ACTIVE NAVIGATION
========================================= */

const sections =
    document.querySelectorAll("section[id]");

const navLinks =
    document.querySelectorAll(".nav a");


window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 200;

        if (
            window.scrollY >= sectionTop
        ) {

            current =
                section.getAttribute("id");

        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            `#${current}`
        ) {

            link.classList.add("active");

        }

    });

});


/* =========================================
   HERO PARALLAX
========================================= */

const mainScreen =
    document.querySelector(".screen-main");

const backScreen =
    document.querySelector(".screen-back");


window.addEventListener("mousemove", event => {

    if (window.innerWidth < 900) {
        return;
    }

    const x =
        (window.innerWidth / 2 - event.clientX) / 70;

    const y =
        (window.innerHeight / 2 - event.clientY) / 70;


    mainScreen.style.transform =
        `translate(${x}px, ${y}px)`;

    backScreen.style.transform =
        `translate(${-x * .5}px, ${-y * .5}px) rotate(1deg)`;

});


/* =========================================
   HEADER SCROLL
========================================= */

const header =
    document.getElementById("header");


window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.position = "fixed";

        header.style.background =
            "rgba(255,159,28,.94)";

        header.style.backdropFilter =
            "blur(12px)";

        header.style.boxShadow =
            "0 10px 30px rgba(0,0,0,.08)";

    } else {

        header.style.position = "absolute";

        header.style.background = "";

        header.style.backdropFilter = "";

        header.style.boxShadow = "";

    }

});