// auth.js

/**
 * Checks if the current page requires authentication and redirects accordingly.
 * @param {boolean} isProtectedPage - True for Dashboard, False for Login/Register pages.
 */
function checkAuth(isProtectedPage) {
    const user = localStorage.getItem('user');

    if (isProtectedPage && !user) {
       
        window.lochttps;
    } else if (!isProtectedPage && user) {
       
        window.location.replace('index.html');
    }
}

/**
 * Registers a new user.
 * @param {string} username 
 * @param {string} password 
 * @param {string} currency - Default currency
 * @returns {object} { success: boolean, message: string }
 */
function registerUser(username, password, currency = '$') {
   
    let users = JSON.parse(localStorage.getItem('registeredUsers')) || [];

    
    const userExists = users.some(u => u.username === username);
    if (userExists) {
        return { success: false, message: "Username already exists! Please choose another." };
    }

    
    const newUser = { username, password, currency };
    users.push(newUser);
    localStorage.setItem('registeredUsers', JSON.stringify(users));

    return { success: true, message: "Registration successful! You can now log in." };
}

/**
 * Verifies credentials and logs the user in.
 * @param {string} username 
 * @param {string} password 
 * @returns {object} { success: boolean, message: string }
 */
function loginUser(username, password) {
   
    let users = JSON.parse(localStorage.getItem('registeredUsers')) || [];

   
    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
        
        const sessionUser = { username: user.username, currency: user.currency };
        localStorage.setItem('user', JSON.stringify(sessionUser));
        return { success: true, message: "Login successful!" };
    } else {
        return { success: false, message: "Invalid username or password." };
    }
}


function logoutUser() {
    localStorage.removeItem('user');
    window.location.replace('login.html');
}