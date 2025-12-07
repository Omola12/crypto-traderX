function register() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (!username || !password) {
        alert("Please fill in all fields");
        return;
    }

    // Save user info in localStorage (demo only)
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    users.push({ username, password });
    localStorage.setItem('users', JSON.stringify(users));

    // Mark user as logged in
    localStorage.setItem('loggedInUser', username);

    // Redirect to dashboard
    window.location.href = "dashboard.html";
}