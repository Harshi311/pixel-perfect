document.addEventListener('DOMContentLoaded', function() {
    // Cache elements
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');

    // Handle login form submission
    if (loginForm) {
        loginForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Prevent form from submitting the default way
            const username = document.getElementById('loginUsername').value.trim();
            const password = document.getElementById('loginPassword').value.trim();

            // Dummy validation - replace with actual validation logic
            if (username === 'admin' && password === 'password') {
                window.location.href = 'index.html'; // Redirect to main page on success
            } else {
                alert('Invalid username or password.');
            }
        });
    }

    // Handle signup form submission
    if (signupForm) {
        signupForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Prevent form from submitting the default way
            const username = document.getElementById('signupUsername').value.trim();
            const password = document.getElementById('signupPassword').value.trim();

            // Dummy validation - replace with actual registration logic
            if (username && password) {
                alert('Sign up successful! You can now log in.');
                window.location.href = 'login.html'; // Redirect to login page after signup
            } else {
                alert('Please fill in all fields.');
            }
        });
    }
});
