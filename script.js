
const themeButton = document.getElementById("themeToggle");

themeButton.addEventListener("click", function() {

    const html = document.documentElement;

    if (html.getAttribute("data-theme") === "dark") {

        html.setAttribute("data-theme", "light");
        themeButton.textContent = "Light Mode";

    } else {

        html.setAttribute("data-theme", "dark");
        themeButton.textContent = "Dark Mode";

    }

});
