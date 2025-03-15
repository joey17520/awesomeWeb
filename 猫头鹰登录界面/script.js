const passwordInput = document.querySelector("#password")
const owlElement = document.querySelector("#owl")

if (passwordInput && owlElement) {
    passwordInput.addEventListener("focus", (e) => {
        passwordInput.classList.add("password")
    });

    passwordInput.addEventListener("blur", (e) => {
        passwordInput.classList.remove("password")
    });
}