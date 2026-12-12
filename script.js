// Create a dark mode button

let button = document.createElement("button");

button.innerHTML = "Toggle Dark Mode";

button.className = "btn";

button.style.position = "fixed";
button.style.bottom = "15px";
button.style.right = "15px";

document.body.appendChild(button);

// Add click functionality

button.addEventListener("click", function() {

    document.body.classList.toggle("dark");

});