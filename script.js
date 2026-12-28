// Welcome message
alert("Welcome to My Website!");

// Button click function
function showMessage() {
    alert("Hello! Thanks for visiting my website.");
}

// Change heading color
function changeColor() {
    document.querySelector("h1").style.color = "red";
}

// Display current date
function showDate() {
    document.getElementById("date").innerHTML =
        new Date().toDateString();
}
