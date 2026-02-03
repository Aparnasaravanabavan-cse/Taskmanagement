document.getElementById('login-form').addEventListener('submit', async function(event) {
    event.preventDefault();
    
    // Fetch user credentials
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Simple authentication (in a real app, this would be server-side)
    if (username && password) {
        try {
            const response = await fetch('/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, password })
            });

            if (response.ok) {
                localStorage.setItem('user', username); // Store username in localStorage
                window.location.href = 'dashboard.html'; // Redirect to dashboard
            } else {
                const errorData = await response.json();
                alert(errorData.message || 'Login failed. Please try again.');
            }
        } catch (error) {
            alert('An error occurred. Please try again later.');
        }
    // Simple authentication (in a real app, this would be server-side)
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username && password) {
      localStorage.setItem('user', username); // Store username in localStorage
      window.location.href = 'dashboard.html'; // Redirect to dashboard
    } else {
      alert('Please enter both username and password.');
    }

    
    // Simple authentication (in a real app, this would be server-side)
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
  
    if (username && password) {
      localStorage.setItem('user', username); // Store username in localStorage
      window.location.href = 'dashboard.html'; // Redirect to dashboard
    } else {
      alert('Please enter both username and password.');
    }
  });
  // Logout function
function logout() {
    localStorage.removeItem('user');
    window.location.href = 'login.html'; // Redirect to login
    // Task creation and display functionality
    // Logout functionality
function logout() {
    // Clear any stored session or user data (example: sessionStorage or localStorage)
    sessionStorage.removeItem("user");  // Example of clearing session storage
    localStorage.removeItem("user");    // Example of clearing local storage
  
    // Redirect to login page (you can change the URL to wherever your login page is)
    window.location.href = 'login.html';  // Replace with your login page URL
  }
  
  // Add the logout event listener to the power-off icon
  document.querySelector('.navbar .logout i').addEventListener('click', logout);
  

  }



// Logout function
function logout() {
  // Clear any stored session or user data (e.g., sessionStorage or localStorage)
  sessionStorage.removeItem("user");  // Clearing session storage
  localStorage.removeItem("user");    // Clearing local storage

  // Redirect to login page
  window.location.href = 'login.html'; // Make sure this points to your actual login page URL
}

// Add the logout event listener to the power-off icon
document.querySelector('.navbar .logout i').addEventListener('click', logout);
