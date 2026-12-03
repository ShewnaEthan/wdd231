const button = document.querySelector("#hamburger")
const nav = document.querySelector("nav")

button.addEventListener("click", () => {
    button.classList.toggle("show")
    nav.classList.toggle("show")
})