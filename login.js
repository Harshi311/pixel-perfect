// login.js

document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.querySelector('form');
    
    loginForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent default form submission

        const username = document.querySelector('input[name="uname"]').value.trim();
        const password = document.querySelector('input[name="psw"]').value.trim();
        
        if (username === '' || password === '') {
            alert('Please fill out all fields.');
            return;
        }
        
        // Simulate validation check (replace with actual server-side validation)
        if (username === 'admin' && password === 'password') {
            // Redirect to main page on successful login
            window.location.href = 'index.html';
        } else {
            alert('Invalid username or password.');
        }
    });
});
