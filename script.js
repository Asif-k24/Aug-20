// This function displays a popup message when called
function showAlert() {
  alert("Hello, World!");
}

// This code listens for a click event on an HTML element with the ID "myButton"
// and triggers the showAlert function when clicked
document.getElementById("myButton").addEventListener("click", showAlert);
