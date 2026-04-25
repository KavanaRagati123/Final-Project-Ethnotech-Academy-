{
    const API = window.API || "http://localhost:8082/api";

    window.switchView = function(view) {
        document.querySelectorAll('.view-section').forEach(s => s.style.display = 'none');
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        
        const target = document.getElementById(`section-${view}`);
        if(target) target.style.display = 'block';
        
        const nav = document.getElementById(`nav-${view}`);
        if(nav) nav.classList.add('active');

        const title = document.getElementById('main-title');
        const subtitle = document.getElementById('main-subtitle');

        if(view === 'post') {
            title.innerText = "Recruiter Dashboard";
            subtitle.innerText = "Connect with the best talent from our campus.";
        } else if(view === 'applicants') {
            title.innerText = "Manage Applicants";
            subtitle.innerText = "Shortlist and schedule interviews for your job postings.";
            fetchApplicants();
        } else if(view === 'chat') {
            title.innerText = "Candidate Communication";
            subtitle.innerText = "Real-time collaboration with potential hires.";
        }
    }

    function showToast(msg, type='success') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}" style="color: ${type === 'success' ? '#00ff88' : '#ff4444'}"></i>
            <span>${msg}</span>
        `;
        container.appendChild(toast);
        setTimeout(() => {
            toast.style.animation = "slideOut 0.4s forwards";
            setTimeout(() => toast.remove(), 400);
        }, 3000);
    }

    function fetchApplicants() {
        const table = document.getElementById('applicants-table');
        fetch(API + "/applications/full")
            .then(r => r.json())
            .then(data => {
                table.innerHTML = "";
                if(data.length === 0) {
                    table.innerHTML = `<tr><td colspan="4" style="padding:2rem; text-align:center;">No applications yet.</td></tr>`;
                    return;
                }
                data.forEach(app => {
                    const tr = document.createElement('tr');
                    tr.style.borderBottom = "1px solid var(--glass-border)";
                    tr.innerHTML = `
                        <td style="padding: 1rem;">
                            <div style="font-weight:600;">${app.studentName}</div>
                            <div style="font-size:0.8rem; color:var(--text-dim);">${app.branch}</div>
                        </td>
                        <td style="padding: 1rem;">${app.role}</td>
                        <td style="padding: 1rem;">
                            <span class="glass" style="padding: 0.3rem 0.8rem; border-radius: 20px; font-size: 0.7rem; color: ${getStatusColor(app.status)}">${app.status}</span>
                        </td>
                        <td style="padding: 1rem;">
                            <div style="display:flex; gap:0.5rem;">
                                <button class="btn btn-primary" style="padding: 0.4rem 0.8rem; font-size: 0.7rem;" onclick="updateStatus(${app.id}, 'SHORTLISTED')">Shortlist</button>
                                <button class="btn" style="padding: 0.4rem 0.8rem; font-size: 0.7rem; background:#ff4444;" onclick="updateStatus(${app.id}, 'REJECTED')">Reject</button>
                            </div>
                        </td>
                    `;
                    table.appendChild(tr);
                });
            });
    }

    window.sendChatMessage = function() {
        const input = document.getElementById('chat-input');
        const container = document.getElementById('chat-messages');
        if(!input || !input.value.trim()) return;

        // Render Sent Message
        const msg = document.createElement('div');
        msg.className = "message sent animate-in";
        msg.innerHTML = `<strong>You:</strong> ${input.value}`;
        container.appendChild(msg);
        
        input.value = "";
        container.scrollTop = container.scrollHeight;

        // Simulated Automated Reply
        setTimeout(() => {
            const reply = document.createElement('div');
            reply.className = "message received animate-in";
            reply.innerHTML = `<strong>Candidate:</strong> Thanks for the message! I am very interested in this role.`;
            container.appendChild(reply);
            container.scrollTop = container.scrollHeight;
            showToast("New response from Candidate!");
        }, 1500);
    }

    function getStatusColor(status) {
        if(status === 'SHORTLISTED') return '#00ff88';
        if(status === 'REJECTED') return '#ff4444';
        return 'var(--primary)';
    }

    window.updateStatus = function(id, newStatus) {
        fetch(API + `/applications/${id}/status`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status: newStatus })
        })
        .then(() => {
            showToast(`Applicant ${newStatus.toLowerCase()} successfully!`);
            fetchApplicants();
        })
        .catch(() => showToast("Failed to update status", "error"));
    }

    window.postJob = function() {
        const company = document.getElementById('company').value;
        const role = document.getElementById('role').value;
        const cgpa = document.getElementById('cgpa').value;

        if(!company || !role || !cgpa) {
            alert("Please fill in all fields");
            return;
        }

        const payload = {
            company: company,
            role: role,
            minCgpa: parseFloat(cgpa)
        };

        fetch(API + "/jobs", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        })
        .then(r => r.json())
        .then(data => {
            alert("Job Posted Successfully!");
            // Clear inputs
            document.getElementById('company').value = "";
            document.getElementById('role').value = "";
            document.getElementById('cgpa').value = "";
        })
        .catch(err => {
            console.error(err);
            alert("Failed to post job. Check backend connection.");
        });
    }
}