// Example of using fetch() with the Flask backend on port 8080

const API_BASE_URL = 'http://localhost:8080/api';

// 1. Sign Up Example
async function signupUser(username, email, password) {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/signup`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, email, password, role: 'MEMBER' }),
        });
        
        const data = await response.json();
        if (response.ok) {
            console.log('Signup successful:', data.message);
        } else {
            console.error('Signup failed:', data.message);
        }
    } catch (error) {
        console.error('Network error:', error);
    }
}

// 2. Sign In Example
async function loginUser(username, password) {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/signin`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password }),
        });

        const data = await response.json();
        if (response.ok) {
            console.log('Login successful, Token:', data.token);
            localStorage.setItem('token', data.token);
        } else {
            console.error('Login failed:', data.message);
        }
    } catch (error) {
        console.error('Network error:', error);
    }
}
