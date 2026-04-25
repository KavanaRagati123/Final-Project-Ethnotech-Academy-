{
    const API = window.API || "http://localhost:8082/api";
    let ALL_JOBS = [];
    const studentId = localStorage.getItem("id") || 1;
    const studentName = localStorage.getItem("name") || "Student User";

    document.addEventListener('DOMContentLoaded', () => {
        fetchJobs();
        setupProfile();
    });

    function setupProfile() {
        const userName = document.getElementById('user-name');
        if(userName) userName.innerText = "Welcome, " + studentName;
        
        // Ensure My Profile nav exists (in case it wasn't in static HTML)
        const navLinks = document.querySelector('.nav-links');
        if(navLinks && !document.getElementById('nav-profile')) {
            const pNav = document.createElement('a');
            pNav.href = "#";
            pNav.className = "nav-item";
            pNav.id = "nav-profile";
            pNav.onclick = () => switchView('profile');
            pNav.innerHTML = `<i class="fas fa-user-circle"></i><span>My Profile</span>`;
            navLinks.insertBefore(pNav, navLinks.lastElementChild);
        }
    }

    window.switchView = function(view) {
        // Hide all sections
        document.querySelectorAll('.view-section').forEach(s => s.style.display = 'none');
        
        // Deactivate all nav items
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        
        // Show target section
        const target = document.getElementById(`section-${view}`);
        if(target) target.style.display = 'block';
        
        // Activate nav item
        const nav = document.getElementById(`nav-${view}`);
        if(nav) nav.classList.add('active');

        // Update Header Text
        const title = document.getElementById('main-title');
        const subtitle = document.getElementById('main-subtitle');

        if(view === 'jobs') {
            title.innerText = "Explore Opportunities";
            subtitle.innerText = "Handpicked jobs specifically for your branch and CGPA.";
            fetchJobs();
        } else if(view === 'apps') {
            title.innerText = "Track Applications";
            subtitle.innerText = "Monitor your progress in the placement season.";
            fetchMyApplications();
        } else if(view === 'interviews') {
            title.innerText = "Interview Hub";
            subtitle.innerText = "Prepare for your scheduled interview rounds.";
            fetchInterviews();
        } else if(view === 'profile') {
            title.innerText = "Account Settings";
            subtitle.innerText = "Manage your academic profile and preferences.";
        }
    }

    function fetchJobs() {
        const container = document.getElementById('jobs-container');
        if(!container) return;

        fetch(API + "/jobs")
            .then(r => r.json())
            .then(jobs => {
                console.log("Fetched jobs:", jobs);
                ALL_JOBS = jobs;
                renderJobs(jobs);
            })
            .catch(err => {
                console.error(err);
                container.innerHTML = `<p style="color: #ff4444;">Failed to load jobs. Check backend connection.</p>`;
            });
    }

    function renderJobs(jobs) {
        const container = document.getElementById('jobs-container');
        container.innerHTML = "";

        if (jobs.length === 0) {
            container.innerHTML = `
                <div class="glass card" style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                    <i class="fas fa-search" style="font-size: 2rem; color: var(--text-dim); margin-bottom: 1rem;"></i>
                    <p>No jobs found matching your criteria.</p>
                </div>
            `;
            return;
        }

        jobs.forEach((job, index) => {
            const tags = job.tags ? job.tags.split(',').map(t => `<span class="badge badge-secondary">${t.trim()}</span>`).join(' ') : '';
            const card = document.createElement('div');
            card.className = "glass card animate-in";
            card.style.animationDelay = `${0.05 * index}s`;
            card.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.5rem;">
                    <div style="width: 50px; height: 50px; background: var(--secondary); border-radius: 12px; display: flex; align-items: center; justify-content: center;">
                        <i class="fas fa-building" style="font-size: 1.5rem;"></i>
                    </div>
                    <span class="glass" style="padding: 0.3rem 0.8rem; border-radius: 20px; font-size: 0.7rem; color: var(--primary);">Full Time</span>
                </div>
                <h3 style="margin-bottom: 0.5rem; font-size: 1.2rem;">${job.role}</h3>
                <p style="font-size: 0.9rem; color: var(--text-dim); margin-bottom: 1rem;">${job.company}</p>
                
                <div style="display: flex; gap: 0.5rem; margin-bottom: 1.5rem; flex-wrap: wrap;">
                    ${tags}
                </div>
                
                <div style="margin-top: auto;">
                    <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1.5rem; font-size: 0.8rem; color: var(--text-dim);">
                        <i class="fas fa-graduation-cap"></i>
                        <span>Min. CGPA: ${job.minCgpa}</span>
                    </div>
                    <button class="btn btn-primary" style="width: 100%; border-radius: 12px;" onclick="applyForJob(${job.id}, this)">Apply Now</button>
                </div>
            `;
            container.appendChild(card);
        });
    }

    window.filterJobs = function() {
        const query = document.getElementById('job-search').value.toLowerCase();
        const filtered = ALL_JOBS.filter(job => 
            job.company.toLowerCase().includes(query) || 
            job.role.toLowerCase().includes(query)
        );
        renderJobs(filtered);
    }

    window.applyForJob = function(jobId, btn) {
        const originalText = btn.innerText;
        btn.disabled = true;
        btn.innerText = "Applying...";

        fetch(API + "/apply", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ studentId: studentId, jobId: jobId })
        })
        .then(r => r.json())
        .then(() => {
            btn.innerText = "Applied";
            btn.style.background = "#00ff88";
            btn.style.boxShadow = "0 0 20px rgba(0, 255, 136, 0.3)";
            showToast("Application submitted successfully!");
        })
        .catch(err => {
            console.error(err);
            btn.disabled = false;
            btn.innerText = originalText;
            alert("Failed to apply. Try again later.");
        });
    }

    function fetchMyApplications() {
        const container = document.getElementById('apps-container');
        if(!container) return;

        fetch(API + `/applications/student/${studentId}`)
            .then(r => r.json())
            .then(apps => {
                console.log("Fetched applications:", apps);
                container.innerHTML = "";
                if(apps.length === 0) {
                    container.innerHTML = `
                        <div class="glass" style="padding: 2rem; border-radius: 12px; text-align: center; color: var(--text-dim);">
                            <i class="fas fa-folder-open" style="font-size: 2rem; display: block; margin-bottom: 1rem;"></i>
                            You haven't applied to any jobs yet.
                        </div>
                    `;
                    return;
                }

                apps.forEach(app => {
                    const item = document.createElement('div');
                    item.className = "glass card animate-in";
                    item.style.padding = "2rem";
                    
                    item.innerHTML = `
                        <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 2rem;">
                            <div>
                                <h3 style="margin-bottom: 0.5rem; position:relative; color:#fff;">${app.role}</h3>
                                <p style="font-size: 0.9rem; color: var(--text-dim);">${app.company}</p>
                            </div>
                            <span class="badge badge-success" style="padding: 0.5rem 1rem;">${app.status}</span>
                        </div>
                        
                        ${getTimelineHtml(app.status)}
                    `;
                    container.appendChild(item);
                });
            });
    }

    window.updateProfile = function() {
        const cgpaInput = document.getElementById('profile-cgpa');
        const cgpa = cgpaInput.value;
        if(!cgpa) return alert("Please enter your CGPA");

        fetch(API + `/students/${studentId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ cgpa: parseFloat(cgpa) })
        })
        .then(r => r.json())
        .then(() => {
            showToast("Profile updated successfully!");
        })
        .catch(() => alert("Failed to update profile"));
    }

    function getStatusColor(status) {
        if(status === 'SHORTLISTED') return '#00ff88';
        if(status === 'REJECTED') return '#ff4444';
        return 'var(--primary)';
    }

    function getTimelineHtml(status) {
        const steps = [
            { label: "Applied", icon: "fa-paper-plane", key: "APPLIED" },
            { label: "Screening", icon: "fa-search", key: "SCREENING" },
            { label: "Interview", icon: "fa-comments", key: "SHORTLISTED" },
            { label: "Decision", icon: "fa-check-double", key: "RESULT" }
        ];

        let currentStep = 0;
        if (status === 'SHORTLISTED') currentStep = 2;
        else if (status === 'REJECTED' || status === 'OFFERED') currentStep = 3;
        else if (status === 'SCREENING') currentStep = 1;
        else currentStep = 0;

        return `
            <div class="status-timeline">
                ${steps.map((s, i) => `
                    <div class="time-step ${i < currentStep ? 'completed' : ''} ${i === currentStep ? 'active' : ''}">
                        <div class="step-icon">
                            <i class="fas ${i < currentStep ? 'fa-check' : s.icon}"></i>
                        </div>
                        <span class="step-label">${s.label}</span>
                    </div>
                `).join('')}
            </div>
        `;
    }

    function fetchInterviews() {
        const container = document.getElementById('interviews-container');
        if(!container) return;

        fetch(API + `/interviews/student/${studentId}`)
            .then(r => r.json())
            .then(interviews => {
                console.log("Fetched interviews:", interviews);
                container.innerHTML = "";
                if(interviews.length === 0) {
                    container.innerHTML = `
                        <div class="glass" style="padding: 1.5rem; border-radius: 12px; text-align: center; color: var(--text-dim); grid-column: 1/-1;">
                            No interviews scheduled yet.
                        </div>
                    `;
                    return;
                }

                interviews.forEach(i => {
                    const card = document.createElement('div');
                    card.className = "glass card animate-in";
                    card.style.padding = "1.5rem";
                    card.style.borderRadius = "12px";
                    card.innerHTML = `
                        <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
                            <div style="width: 40px; height: 40px; border-radius: 8px; background: var(--secondary); display: flex; align-items: center; justify-content: center;">
                                <i class="fas fa-video"></i>
                            </div>
                            <span class="glass" style="padding: 0.3rem 0.8rem; border-radius: 20px; font-size: 0.7rem; color: #00ff88;">Scheduled</span>
                        </div>
                        <h4 style="margin-bottom: 0.2rem;">${i.role}</h4>
                        <p style="font-size: 0.8rem; color: var(--text-dim); margin-bottom: 1rem;">${i.company}</p>
                        <div style="border-top: 1px solid var(--glass-border); padding-top: 1rem; display: flex; flex-direction: column; gap: 0.5rem;">
                            <div style="font-size: 0.8rem;"><i class="far fa-calendar" style="margin-right: 0.5rem;"></i> ${i.date}</div>
                            <div style="font-size: 0.8rem;"><i class="far fa-clock" style="margin-right: 0.5rem;"></i> ${i.timeSlot}</div>
                        </div>
                    `;
                    container.appendChild(card);
                });
            });
    }

    function showToast(msg) {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = "toast success animate-in";
        toast.innerHTML = `<i class="fas fa-check-circle" style="color: #00ff88"></i><span>${msg}</span>`;
        container.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 500);
        }, 3000);
    }
}