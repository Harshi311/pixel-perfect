// signup.js

document.addEventListener('DOMContentLoaded', function() {
    const signupForm = document.querySelector('form');
    
    signupForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent default form submission

        const username = document.querySelector('input[name="uname"]').value.trim();
        const email = document.querySelector('input[name="email"]').value.trim();
        const password = document.querySelector('input[name="psw"]').value.trim();
        
        if (username === '' || email === '' || password === '') {
            alert('Please fill out all fields.');
            return;
        }

        // Simulate validation check (replace with actual server-side validation)
        if (username.length >= 3 && email.includes('@') && password.length >= 6) {
            // Redirect to login page on successful signup
            alert('Signup successful! Please log in.');
            window.location.href = 'login.html';
        } else {
            alert('Please ensure all fields are correctly filled.');
        }
    });
});
