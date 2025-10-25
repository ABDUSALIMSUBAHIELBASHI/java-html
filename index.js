// Get a reference to the button element
const button = document.getElementById('myButton');

// Register an event listener for the 'click' event
button.addEventListener('click', function(event) {
    // This function is the event handler
    console.log('Button was clicked!');
    alert('Hello, Event!');
});