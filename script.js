// script.js

// Function to handle the form submission and EmailJS logic
function sendmail(event) {
    // 1. This is crucial: stop the form from reloading the page
    event.preventDefault(); 

    let parms = {
        name: document.getElementById('fullname').value,
        sendermail: document.getElementById('sendermail').value,
        number: document.getElementById('phone').value,
        // The optional chaining (?.) is good, but make sure to handle the case 
        // where no radio button is checked.
        gender: document.querySelector('input[name="gender"]:checked')?.value || "Not specified",
        birth: document.getElementById('birth').value,
        therapy: document.getElementById('therapy').value,
        email: document.getElementById('recieve').value, // must match template variable in EmailJS
        reason: document.getElementById('reason').value
    };

    // 2. Send the email and handle success/error
    emailjs.send('service_cf1v2sl', 'template_2zqdbmn', parms)
        .then((response) => {
            console.log('SUCCESS!', response.status, response.text);
            alert('Email sent successfully!');
            document.getElementById('appointmentForm').reset(); // Optional: Clear the form
        }, (error) => {
            console.log('FAILED...', error);
            alert('Email failed to send. Error: ' + error.text);
        });
}

// 3. Add an event listener to the form element
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('appointmentForm');
    if (form) {
        // When the form is submitted (e.g., button clicked or Enter pressed)
        form.addEventListener('submit', sendmail);
    }
});

// IMPORTANT: The promise resolution for 'alert' was also incorrect.
// emailjs.send(..., parms).then(alert('Email sent!!!')) executes alert immediately.
// You must pass a function to .then() to execute after the promise resolves, 
// as done in the corrected version above.