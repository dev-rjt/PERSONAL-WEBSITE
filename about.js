

const icon = document.getElementById("themeIcon");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    icon.src = "images/sun.png";
} else {
    icon.src = "images/moon.png";
}

icon.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        icon.src = "images/sun.png";
        localStorage.setItem("theme", "dark");
    } else {
        icon.src = "images/moon.png";
        localStorage.setItem("theme", "light");
    }
});