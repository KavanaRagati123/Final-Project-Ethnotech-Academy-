{
    const API = window.API || "http://localhost:8082/api";
    let CURRENT_TAB = 'students';

    document.addEventListener('DOMContentLoaded', () => {
        fetchStats();
        switchHistoryTab('students');
    });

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

        if(view === 'overview') {
            title.innerText = "Placement Analytics";
            subtitle.innerText = "Real-time insights into this season's placement drive.";
            fetchStats();
            switchHistoryTab(CURRENT_TAB);
        } else if(view === 'companies') {
            title.innerText = "Partner Network";
            subtitle.innerText = "Collaboration details for top hiring companies.";
        }
    }

    function fetchStats() {
        fetch(API + "/analytics")
            .then(r => r.json())
            .then(data => {
                document.getElementById('stat-students').innerText = data.students || 0;
                document.getElementById('stat-jobs').innerText = data.jobs || 0;
                document.getElementById('stat-applications').innerText = data.applications || 0;
            })
            .catch(err => console.error(err));
    }

    window.switchHistoryTab = function(type) {
        CURRENT_TAB = type;
        
        // Update tab buttons
        document.querySelectorAll('.btn-tab').forEach(btn => {
            btn.classList.remove('active');
            btn.style.background = 'transparent';
            btn.style.boxShadow = 'none';
        });
        
        const activeBtn = document.getElementById(`tab-${type}`);
        activeBtn.classList.add('active');
        activeBtn.style.background = 'var(--primary)';
        activeBtn.style.boxShadow = '0 0 15px rgba(0, 243, 255, 0.3)';

        renderHistory(type);
    }

    function renderHistory(type) {
        const header = document.getElementById('history-header');
        const body = document.getElementById('history-body');
        
        body.innerHTML = `<tr><td colspan="4" style="padding: 2rem; text-align: center;"><i class="fas fa-spinner fa-spin"></i> Loading hierarchy details...</td></tr>`;

        if (type === 'students') {
            header.innerHTML = `
                <th style="padding: 1rem;">Name</th>
                <th style="padding: 1rem;">Branch</th>
                <th style="padding: 1rem;">CGPA</th>
                <th style="padding: 1rem;">Email</th>
            `;
            fetch(API + "/students")
                .then(r => r.json())
                .then(data => {
                    body.innerHTML = data.filter(u => u.role === 'STUDENT').map(u => `
                        <tr style="border-bottom: 1px solid var(--glass-border);">
                            <td style="padding: 1rem; font-weight: 600;">${u.name}</td>
                            <td style="padding: 1rem;">${u.branch}</td>
                            <td style="padding: 1rem;"><span class="badge badge-primary">${u.cgpa}</span></td>
                            <td style="padding: 1rem; font-size: 0.8rem; color: var(--text-dim);">${u.email}</td>
                        </tr>
                    `).join('') || `<tr><td colspan="4" style="padding: 2rem; text-align: center;">No students found.</td></tr>`;
                });

        } else if (type === 'jobs') {
            header.innerHTML = `
                <th style="padding: 1rem;">Company</th>
                <th style="padding: 1rem;">Role</th>
                <th style="padding: 1rem;">Min. CGPA</th>
                <th style="padding: 1rem;">Tags</th>
            `;
            fetch(API + "/jobs")
                .then(r => r.json())
                .then(data => {
                    body.innerHTML = data.map(j => `
                        <tr style="border-bottom: 1px solid var(--glass-border);">
                            <td style="padding: 1rem; font-weight: 600;">${j.company}</td>
                            <td style="padding: 1rem;">${j.role}</td>
                            <td style="padding: 1rem;">${j.minCgpa}</td>
                            <td style="padding: 1rem; font-size: 0.7rem;">${j.tags}</td>
                        </tr>
                    `).join('') || `<tr><td colspan="4" style="padding: 2rem; text-align: center;">No jobs found.</td></tr>`;
                });

        } else if (type === 'apps') {
            header.innerHTML = `
                <th style="padding: 1rem;">Student</th>
                <th style="padding: 1rem;">Company</th>
                <th style="padding: 1rem;">Role</th>
                <th style="padding: 1rem;">Status</th>
            `;
            fetch(API + "/applications/full")
                .then(r => r.json())
                .then(data => {
                    body.innerHTML = data.map(a => `
                        <tr style="border-bottom: 1px solid var(--glass-border);">
                            <td style="padding: 1rem; font-weight: 600;">${a.studentName}</td>
                            <td style="padding: 1rem;">${a.company}</td>
                            <td style="padding: 1rem;">${a.role}</td>
                            <td style="padding: 1rem;"><span class="glass" style="padding: 0.3rem 0.8rem; border-radius: 20px; font-size: 0.7rem; color: #00f3ff;">${a.status}</span></td>
                        </tr>
                    `).join('') || `<tr><td colspan="4" style="padding: 2rem; text-align: center;">No application history found.</td></tr>`;
                });
        }
    }
}