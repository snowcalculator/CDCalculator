document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.getElementById("navigation");

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", function () {
            navigation.classList.toggle("active");
        });

    }


    const navLinks = document.querySelectorAll(".navigation a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            if (window.innerWidth <= 700) {
                navigation.classList.remove("active");
            }

        });

    });


    const faqQuestions =
        document.querySelectorAll(".faq-question");

    faqQuestions.forEach(function (question) {

        question.addEventListener("click", function () {

            const item = question.parentElement;

            document.querySelectorAll(".faq-item")
                .forEach(function (faq) {

                    if (faq !== item) {
                        faq.classList.remove("active");
                    }

                });

            item.classList.toggle("active");

            const icon = question.querySelector("span");

            if (item.classList.contains("active")) {
                icon.textContent = "−";
            } else {
                icon.textContent = "+";
            }

        });

    });


    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

});