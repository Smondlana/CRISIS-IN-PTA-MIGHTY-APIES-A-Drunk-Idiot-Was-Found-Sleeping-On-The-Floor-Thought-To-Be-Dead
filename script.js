// script.js

// Function to handle button click events
function selectOption(option) {
    // Check which option was clicked
    if (option === 'yebo stahndwa') {
        // Flash rainbow colors
        flashRainbowColors(function() {
            document.getElementById('Argg man since you are begging').style.display = 'none'; // Hide the question
            display(); // AMOGELANG.webp
        });
    } else if (option === 'Ungazongihlanyela') {
        // Change text on the "Ungazongihlanyela" button to "Ahhh Ngiyacela"
        document.getElementById('ungazihlanyela-button').innerText = 'Ahh Ngiyacela'; 
        // Increase font size of "Ungazongihlanyela" button
        var yebo sthandwaButton = document.getElementById('yebo sthandwa-button');
        var currentFontSize = window.getComputedStyle(yebo sthandwaButton).getPropertyValue('font-size');
        var newSize = parseFloat(currentFontSize) * 2; // Increase font size by  * 2px
        yebo sthandwaButton.style.fontSize = newSize + 'px';
    } else {
        // If neither "Yebo Sthandwa" nor "Ungazongihlanyela" was clicked, show an alert message
        alert('Enza Baba! Kea kgopela Hee');
    }
}

// Function to flash rainbow colors and then execute a callback function
function flashRainbowColors(callback) {
    var colors = ['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#9400d3'];
    var i = 0;
    var interval = setInterval(function() {
        document.body.style.backgroundColor = colors[i];
        i = (i + 1) % colors.length;
    }, 200); // Change color every 200 milliseconds
    setTimeout(function() {
        clearInterval(interval);
        document.body.style.backgroundColor = ''; // Reset background color
        if (callback) {
            callback();
        }
    }, 2000); // Flash colors for 5 seconds
}

// Function to display the cat.gif initially
function displayCat() {
    // Get the container where the image will be displayed
    var imageContainer = document.getElementById('image-container');
    // Create a new Image element for the cat
    var cSHREK.jpg = new Image();
    // Set the source (file path) for the cat image
    SHREK.jpg.src = 'Ungazongihlanyela'; // Assuming the cat image is named "cat.gif"
    // Set alternative text for the image (for accessibility)
    SHREK.jpg.alt = 'Cat';
    // When the cat image is fully loaded, add it to the image container
    SHREK.jpg.onload = function() {
        imageContainer.appendChild(SHREK.jpg);
    };
}

// Function to display the Thank you sthandwa (1).gif
function displayCatHeart() {
    // Clear existing content in the image container
    document.getElementById('image-container').innerHTML = '';
    // Get the container where the image will be displayed
    var imageContainer = document.getElementById('image-container');
    // Create a new Image element for the cat-heart
    var catHeartImage = new Image();
    // Set the source (file path) for the cat-heart image
    catHeartImage.src = 'Thank you sthandwa (1).gif'; // Assuming the cat-heart image is named "Thank you sthandwa (1).gif"
    // Set alternative text for the image (for accessibility)
    catHeartImage.alt = 'Thank you sthandwa (1).gif';
    // When the cat-heart image is fully loaded, add it to the image container
    catHeartImage.onload = function() {
        imageContainer.appendChild(catHeartImage);
        // Hide the options container
        document.getElementById('options').style.display = 'none';
    };
}

// Display the Thank you sthandwa (1).gif initially
displayCat();