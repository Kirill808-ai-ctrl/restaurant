const burger = document.querySelector(".burger");
const nav = document.querySelector(".nav");

if (burger) {
    burger.addEventListener("click", function () {

        nav.classList.toggle("nav--open");

        burger.classList.toggle("burger--active");

    });
}