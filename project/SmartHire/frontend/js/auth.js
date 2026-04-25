if (!window.API) window.API = "http://localhost:8082/api";
const API = window.API;

function login(){
    const email = document.getElementById('email').value;
    const pass = document.getElementById('pass').value;
    const msg = document.getElementById('msg');

    if(!email || !pass) {
        showMsg("Please fill in all fields", "text-secondary");
        return;
    }

    showMsg("Authenticating...", "var(--primary)");

    fetch(API + "/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email, password: pass })
    })
    .then(r => r.json())
    .then(d => {
        if(d.token) {
            localStorage.setItem("token", d.token);
            localStorage.setItem("role", d.role);
            localStorage.setItem("id", d.id);
            localStorage.setItem("name", d.name);

            showMsg("Login Successful! Redirecting...", "#00ff88");
            
            setTimeout(() => {
                if (d.role === 'STUDENT') window.location.href = "student.html";
                else if (d.role === 'RECRUITER') window.location.href = "recruiter.html";
                else if (d.role === 'ANALYTICS') window.location.href = "analytics.html";
                else window.location.href = "student.html";
            }, 1000);
        } else {
            showMsg("Invalid credentials. Please try again.", "#ff4444");
        }
    })
    .catch(err => {
        console.error(err);
        showMsg("Server error. Is the backend running?", "#ff4444");
    });
}

function showMsg(text, color) {
    const msg = document.getElementById('msg');
    if (msg) {
        msg.innerText = text;
        msg.style.color = color;
    }
}

function logout() {
    localStorage.clear();
    window.location.href = "index.html";
}

function checkAuth(requiredRole) {
    const token = localStorage.getItem("token");
    const userRole = localStorage.getItem("role");
    
    if (!token) {
        window.location.href = "index.html";
        return;
    }
    
    if (requiredRole && userRole !== requiredRole) {
        alert("Access Denied: Unauthorized Role");
        window.location.href = "index.html";
    }
}