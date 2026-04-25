const MOCK_NOTIFICATIONS = {
    student: [
        { id: 1, title: "Application Viewed", msg: "Google just viewed your Software Engineer application.", time: "2m ago", icon: "fa-eye" },
        { id: 2, title: "Interview Scheduled", msg: "Apple invited you for an iOS Developer interview.", time: "1h ago", icon: "fa-calendar-check" },
        { id: 3, title: "New Job Match", msg: "Microsoft posted a new role matching your skills.", time: "3h ago", icon: "fa-briefcase" }
    ],
    recruiter: [
        { id: 1, title: "New Applicant", msg: "Jeelan Student applied for Software Engineer position.", time: "5m ago", icon: "fa-user-plus" },
        { id: 2, title: "Interview Ready", msg: "The interview room for Apple is now open.", time: "20m ago", icon: "fa-door-open" },
        { id: 3, title: "Feedback Pending", msg: "Please provide feedback for yesterday's candidates.", time: "4h ago", icon: "fa-comment-dots" }
    ],
    analytics: [
        { id: 1, title: "System Health", msg: "All backend services are operating normally.", time: "10m ago", icon: "fa-server" },
        { id: 2, title: "Placement Milestone", msg: "50 students placed this week! (New Record)", time: "2h ago", icon: "fa-trophy" },
        { id: 3, title: "Database Sync", msg: "Daily database backup completed successfully.", time: "6h ago", icon: "fa-database" }
    ]
};

function toggleNotifications() {
    const panel = document.getElementById('notif-panel');
    if(panel) panel.classList.toggle('open');
}

function initNotifications(role) {
    const list = document.getElementById('notif-list');
    if(!list) return;

    const items = MOCK_NOTIFICATIONS[role] || [];
    list.innerHTML = items.map(n => `
        <div class="notif-item animate-in">
            <div style="display: flex; gap: 1rem; align-items: start;">
                <div style="width: 35px; height: 35px; border-radius: 50%; background: var(--glass); display: flex; align-items: center; justify-content: center; color: var(--primary);">
                    <i class="fas ${n.icon}"></i>
                </div>
                <div style="flex: 1;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 0.2rem;">
                        <span style="font-weight: 600; font-size: 0.85rem;">${n.title}</span>
                        <span style="font-size: 0.7rem; color: var(--text-dim);">${n.time}</span>
                    </div>
                    <p style="font-size: 0.75rem; margin: 0;">${n.msg}</p>
                </div>
            </div>
        </div>
    `).join('');
}
