// ============================================================
        //  AUTHENTICATION SYSTEM
        // ============================================================

        const AUTH_KEY = 'hcms_auth_user';

        function getAuthUser() {
            try {
                const data = localStorage.getItem(AUTH_KEY);
                return data ? JSON.parse(data) : null;
            } catch { return null; }
        }

        function setAuthUser(user) {
            localStorage.setItem(AUTH_KEY, JSON.stringify(user));
        }

        function clearAuthUser() {
            localStorage.removeItem(AUTH_KEY);
        }

        function isLoggedIn() {
            return !!getAuthUser();
        }

        function getLoggedInUser() {
            return getAuthUser();
        }

        // Update nav UI based on auth state
        function updateNavAuthUI() {
            const user = getAuthUser();
            const authBtns = document.getElementById('nav-auth-buttons');
            const logoutItem = document.getElementById('nav-logout-item');
            const greetingSpan = document.getElementById('greeting-username');

            if (user) {
                // Logged in: hide auth buttons, show logout
                if (authBtns) authBtns.classList.add('hidden');
                if (logoutItem) {
                    logoutItem.classList.remove('hidden');
                }
                if (greetingSpan) greetingSpan.textContent = user.name || 'User';
            } else {
                // Logged out: show auth buttons, hide logout
                if (authBtns) authBtns.classList.remove('hidden');
                if (logoutItem) {
                    logoutItem.classList.add('hidden');
                }
            }
        }

        // Signup handler
        function handleSignup(e) {
            e.preventDefault();
            const name = document.getElementById('signup-name').value.trim();
            const email = document.getElementById('signup-email').value.trim();
            const password = document.getElementById('signup-password').value;
            const studentId = document.getElementById('signup-student-id').value.trim() || 'STU-' + Math.floor(10000 + Math.random() *
                90000);

            if (!name || !email || !password) {
                showToast('Please fill in all required fields.', 'error');
                return;
            }
            if (password.length < 6) {
                showToast('Password must be at least 6 characters.', 'error');
                return;
            }

            // Check if user already exists
            const existing = getAuthUser();
            if (existing && existing.email === email) {
                showToast('An account with this email already exists. Please sign in.', 'error');
                return;
            }

            const user = {
                name: name,
                email: email,
                studentId: studentId,
                role: email.includes('admin') || email.includes('warden') ? 'admin' : 'student',
                registeredAt: new Date().toISOString()
            };

            setAuthUser(user);
            updateNavAuthUI();
            showToast(`Welcome ${name}! Account created successfully. 🎉`, 'success');

            // Redirect to home
            window.location.hash = '#home';
            document.getElementById('signup-form').reset();
        }

        // Login handler
        function handleLogin(e) {
            e.preventDefault();
            const email = document.getElementById('login-email').value.trim();
            const password = document.getElementById('login-password').value;

            if (!email || !password) {
                showToast('Please enter both email and password.', 'error');
                return;
            }

            // For demo: if user exists in localStorage with same email, log them in
            // Otherwise, create a new session (or allow any email with password length > 0)
            const existing = getAuthUser();

            if (existing && existing.email === email) {
                // Existing user - just log them in
                setAuthUser(existing);
                updateNavAuthUI();
                showToast(`Welcome back, ${existing.name}! ✅`, 'success');
                window.location.hash = existing.role === 'admin' ? '#admin-dashboard' : '#student-dashboard';
                document.getElementById('login-form').reset();
                return;
            }

            // New login: create a user session (simplified - in real app, validate against DB)
            // For demo purposes, we'll create a user if the email looks valid
            if (password.length >= 1) {
                const newUser = {
                    name: email.split('@')[0].replace(/[^a-zA-Z]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) || 'Student',
                    email: email,
                    studentId: 'STU-' + Math.floor(10000 + Math.random() * 90000),
                    role: email.includes('admin') || email.includes('warden') ? 'admin' : 'student',
                    registeredAt: new Date().toISOString()
                };
                setAuthUser(newUser);
                updateNavAuthUI();
                showToast(`Welcome ${newUser.name}! You are now signed in. ✅`, 'success');
                window.location.hash = newUser.role === 'admin' ? '#admin-dashboard' : '#student-dashboard';
                document.getElementById('login-form').reset();
            } else {
                showToast('Invalid credentials. Please try again.', 'error');
            }
        }

        // Logout handler (exposed globally)
        window.handleLogout = function() {
            const user = getAuthUser();
            const name = user ? user.name : 'User';
            clearAuthUser();
            updateNavAuthUI();
            showToast(`👋 You are logged out, ${name}.`, 'info');
            window.location.hash = '#home';
            // Refresh any dashboard data
            renderStudentDashboard();
            renderAdminDashboard();
        };

        // ============================================================
        //  EXISTING APP LOGIC (Preserved & Integrated)
        // ============================================================

        const INITIAL_COMPLAINTS = [{
            id: 'HCMS-2026-8942',
            studentName: 'Alex Rivera',
            studentId: 'STU-88219',
            block: 'Block B - Boys Hostel',
            roomNumber: '304-B',
            category: 'Internet / Wi-Fi',
            priority: 'High',
            description: 'Wi-Fi router on the 3rd floor is disconnecting every 5 minutes during online lectures.',
            date: '2026-07-24',
            status: 'In Progress',
            assignedStaff: 'Kevin Vance (IT)'
        }, {
            id: 'HCMS-2026-8943',
            studentName: 'Sophia Chen',
            studentId: 'STU-99412',
            block: 'Block A - Girls Hostel',
            roomNumber: '112-A',
            category: 'Water Supply',
            priority: 'Urgent',
            description: 'Bathroom tap leaking heavily in Room 112-A causing floor flooding.',
            date: '2026-07-25',
            status: 'Pending',
            assignedStaff: 'Unassigned'
        }, {
            id: 'HCMS-2026-8901',
            studentName: 'Michael Brown',
            studentId: 'STU-77103',
            block: 'Block C - Boys Hostel',
            roomNumber: '402-C',
            category: 'Electrical Issues',
            priority: 'Medium',
            description: 'Study desk light fixture socket is faulty and spark flickered.',
            date: '2026-07-22',
            status: 'Resolved',
            assignedStaff: 'Robert Miller (Electrician)'
        }, {
            id: 'HCMS-2026-8855',
            studentName: 'Emma Watson',
            studentId: 'STU-65239',
            block: 'Block A - Girls Hostel',
            roomNumber: '208-A',
            category: 'Cleanliness & Hygiene',
            priority: 'Low',
            description: 'Corridor bin cleanup requested post weekend.',
            date: '2026-07-21',
            status: 'Resolved',
            assignedStaff: 'Sanitation Crew Alpha'
        }];

        function getComplaints() {
            const d = localStorage.getItem('hcms_complaints');
            if (!d) {
                localStorage.setItem('hcms_complaints', JSON.stringify(INITIAL_COMPLAINTS));
                return INITIAL_COMPLAINTS;
            }
            return JSON.parse(d);
        }

        function saveComplaints(c) {
            localStorage.setItem('hcms_complaints', JSON.stringify(c));
        }

        function showToast(msg, type = 'info') {
            const container = document.getElementById('toast-container');
            const t = document.createElement('div');
            t.className = 'toast';
            let icon = 'fa-circle-info';
            if (type === 'success') icon = 'fa-circle-check';
            if (type === 'error') icon = 'fa-circle-xmark';
            t.innerHTML = `<i class="fa-solid ${icon}" style="color:var(--primary-color);"></i> <span>${msg}</span>`;
            container.appendChild(t);
            setTimeout(() => t.remove(), 4000);
        }
        window.showToast = showToast;

        function closeModal(id) {
            document.getElementById(id)?.classList.remove('active');
        }
        window.closeModal = closeModal;

        function navigate(hash) {
            const h = hash || '#home';
            document.querySelectorAll('.view-section').forEach(s => {
                if ('#' + s.id === h) s.classList.add('active');
                else s.classList.remove('active');
            });
            document.querySelectorAll('.nav-link').forEach(l => {
                if (l.getAttribute('href') === h) l.classList.add('active');
                else l.classList.remove('active');
            });
            window.scrollTo({ top: 0, behavior: 'smooth' });

            if (h === '#student-dashboard') renderStudentDashboard();
            if (h === '#admin-dashboard') renderAdminDashboard();
            if (h === '#track-status') performSearch();

            // Close mobile menu
            document.getElementById('nav-menu')?.classList.remove('mobile-active');
        }

        window.addEventListener('hashchange', () => navigate(window.location.hash));

        // Theme toggle
        document.getElementById('theme-toggle')?.addEventListener('click', () => {
            const curr = document.documentElement.getAttribute('data-theme');
            const next = curr === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', next);
            showToast(`Switched to ${next.toUpperCase()} theme`, 'info');
        });

        // Mobile menu toggle
        document.getElementById('mobile-toggle')?.addEventListener('click', () => {
            document.getElementById('nav-menu')?.classList.toggle('mobile-active');
        });

        // Category selector
        function selectCategory(cat) {
            window.location.hash = '#submit-complaint';
            setTimeout(() => {
                const sel = document.getElementById('complaint-category');
                if (sel) sel.value = cat;
            }, 100);
        }
        window.selectCategory = selectCategory;

        // Complaint form submission
        document.getElementById('complaint-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            const id = 'HCMS-2026-' + Math.floor(1000 + Math.random() * 9000);
            const name = document.getElementById('student-name').value;
            const studentId = document.getElementById('student-id').value;
            const block = document.getElementById('hostel-block').value;
            const roomNumber = document.getElementById('room-number').value;
            const category = document.getElementById('complaint-category').value;
            const priority = document.getElementById('complaint-priority').value;
            const description = document.getElementById('complaint-desc').value;

            const list = getComplaints();
            list.unshift({
                id,
                studentName: name,
                studentId,
                block,
                roomNumber,
                category,
                priority,
                description,
                date: new Date().toISOString().split('T')[0],
                status: 'Pending',
                assignedStaff: 'Unassigned'
            });
            saveComplaints(list);

            showToast(`Ticket ${id} registered successfully!`, 'success');
            window.location.hash = '#track-status';
            setTimeout(() => {
                document.getElementById('track-search-input').value = id;
                performSearch();
            }, 150);
        });

        // Track search
        function performSearch() {
            const query = (document.getElementById('track-search-input')?.value || '').trim().toUpperCase();
            const list = getComplaints();
            const item = list.find(c => c.id.toUpperCase() === query || c.studentId.toUpperCase() === query);
            const box = document.getElementById('tracker-result-box');
            if (!box) return;

            if (!item) {
                box.innerHTML =
                    `<div class="glass-card" style="text-align:center;"><h3>No Ticket Found</h3><p style="color:var(--text-muted);">Checked ticket query: ${query}</p></div>`;
                return;
            }

            let badgeClass = 'badge-pending';
            if (item.status === 'In Progress') badgeClass = 'badge-in-progress';
            if (item.status === 'Resolved') badgeClass = 'badge-resolved';

            box.innerHTML = `
                    <div class="glass-card">
                        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem; margin-bottom:1.5rem;">
                            <div>
                                <h3>Ticket: ${item.id}</h3>
                                <p style="color:var(--text-muted); font-size:0.9rem;">${item.studentName} (${item.studentId}) • Room ${item.roomNumber}, ${item.block}</p>
                            </div>
                            <span class="badge ${badgeClass}">${item.status}</span>
                        </div>
                        <div style="background:rgba(7,12,30,0.5); padding:1rem; border-radius:10px; margin-bottom:1rem;">
                            <strong>Category:</strong> ${item.category} | <strong>Priority:</strong> ${item.priority} | <strong>Assigned Staff:</strong> ${item.assignedStaff}
                        </div>
                        <p style="color:var(--text-muted);">${item.description}</p>
                    </div>
                `;
        }
        window.performSearch = performSearch;

        document.getElementById('track-search-btn')?.addEventListener('click', performSearch);
        document.getElementById('track-search-input')?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') performSearch();
        });

        // Student Dashboard
        function renderStudentDashboard() {
            const list = getComplaints();
            const tbody = document.getElementById('student-complaints-tbody');
            if (tbody) {
                tbody.innerHTML = list.map(c => `
                        <tr>
                            <td><strong>${c.id}</strong></td>
                            <td>${c.category}</td>
                            <td>${c.date}</td>
                            <td><span class="badge badge-pending">${c.priority}</span></td>
                            <td><span class="badge badge-${c.status.toLowerCase().replace(' ', '-')}">${c.status}</span></td>
                            <td>${c.assignedStaff}</td>
                            <td><button class="btn-outline-pill" style="padding:0.3rem 0.8rem; font-size:0.8rem;" onclick="openPass('${c.id}')">Receipt</button></td>
                        </tr>
                    `).join('');
            }
        }
        window.renderStudentDashboard = renderStudentDashboard;

        // Admin Dashboard
        function renderAdminDashboard() {
            const list = getComplaints();
            const tbody = document.getElementById('admin-complaints-tbody');
            if (tbody) {
                tbody.innerHTML = list.map(c => `
                        <tr>
                            <td><strong>${c.id}</strong></td>
                            <td>${c.studentName}</td>
                            <td>${c.block} (${c.roomNumber})</td>
                            <td>${c.category}</td>
                            <td>${c.priority}</td>
                            <td>
                                <select class="form-control" style="padding:0.3rem; font-size:0.85rem;" onchange="changeStatus('${c.id}', this.value)">
                                    <option value="Pending" ${c.status==='Pending'?'selected':''}>Pending</option>
                                    <option value="In Progress" ${c.status==='In Progress'?'selected':''}>In Progress</option>
                                    <option value="Resolved" ${c.status==='Resolved'?'selected':''}>Resolved</option>
                                </select>
                            </td>
                            <td><button class="btn-outline-pill" style="padding:0.3rem 0.8rem; font-size:0.8rem;" onclick="assignStaffPrompt('${c.id}')">Assign</button></td>
                        </tr>
                    `).join('');
            }
        }
        window.renderAdminDashboard = renderAdminDashboard;

        function changeStatus(id, stat) {
            const list = getComplaints();
            const item = list.find(c => c.id === id);
            if (item) {
                item.status = stat;
                saveComplaints(list);
                showToast(`Updated ${id} to ${stat}`, 'success');
                renderAdminDashboard();
            }
        }
        window.changeStatus = changeStatus;

        function assignStaffPrompt(id) {
            const st = prompt('Enter Maintenance Staff Name:');
            if (st) {
                const list = getComplaints();
                const item = list.find(c => c.id === id);
                if (item) {
                    item.assignedStaff = st;
                    item.status = 'In Progress';
                    saveComplaints(list);
                    showToast(`Assigned ${st} to ${id}`, 'info');
                    renderAdminDashboard();
                }
            }
        }
        window.assignStaffPrompt = assignStaffPrompt;

        function openPass(id) {
            const item = getComplaints().find(c => c.id === id);
            if (item) {
                document.getElementById('receipt-details-text').textContent =
                    `Pass Receipt for ${item.id} - ${item.studentName} (Room ${item.roomNumber}, ${item.block}) - ${item.category}`;
                document.getElementById('receipt-modal').classList.add('active');
            }
        }
        window.openPass = openPass;

        function switchAdminTab(idx) {
            document.querySelectorAll('.sidebar-item').forEach((it, i) => {
                if (i === idx) it.classList.add('active');
                else it.classList.remove('active');
            });
            document.querySelectorAll('.admin-tab-content').forEach((tc, i) => {
                if (i === idx) tc.classList.add('active');
                else tc.classList.remove('active');
            });
        }
        window.switchAdminTab = switchAdminTab;

        function resetDB() {
            if (confirm('Reset all complaints to default state?')) {
                localStorage.removeItem('hcms_complaints');
                getComplaints();
                showToast('Database reset', 'success');
                renderAdminDashboard();
                renderStudentDashboard();
            }
        }
        window.resetDB = resetDB;

        // Live clock
        setInterval(() => {
            const el = document.getElementById('live-clock');
            if (el) el.textContent = new Date().toLocaleTimeString();
        }, 1000);

        // ============================================================
        //  INITIALIZATION
        // ============================================================

        document.addEventListener('DOMContentLoaded', () => {
            // Init auth UI
            updateNavAuthUI();

            // Init complaints
            getComplaints();

            // Bind auth forms
            document.getElementById('signup-form')?.addEventListener('submit', handleSignup);
            document.getElementById('login-form')?.addEventListener('submit', handleLogin);

            // Navigate to current hash
            navigate(window.location.hash || '#home');

            // Contact form
            document.getElementById('contact-form')?.addEventListener('submit', (e) => {
                e.preventDefault();
                showToast('Thank you! Your message has been sent to Warden Office.', 'success');
                e.target.reset();
            });

            // FAQ accordion (simple)
            document.querySelectorAll('.faq-question')?.forEach(q => {
                q.addEventListener('click', function() {
                    this.parentElement.classList.toggle('active');
                });
            });

            // Auto-track if hash is track-status
            if (window.location.hash === '#track-status') {
                setTimeout(performSearch, 200);
            }
        });