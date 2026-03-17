const secretCode = "WhisperNet"; // Secret code
const submitButton = document.getElementById('submit-code');
const secretInput = document.getElementById('secret-code');
const errorMessage = document.getElementById('error-message');
const hackingScreen = document.getElementById('hacking-screen');

submitButton.onclick = function() {
    const enteredCode = secretInput.value;

    if (enteredCode === secretCode) {
        // Trigger the animation
        hackingScreen.style.display = 'block';

        
        setTimeout(function() {
            window.location.href = "whisperNet.html"; 
        }, 15000); 
    } else {
        
        errorMessage.textContent = "No match found. Sometimes the right pair is hidden in plain sight.";
        errorMessage.style.visibility = "visible";
    }
};
