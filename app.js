const STORAGE_KEY = "gradeflow-local-v4";

const icon = {
  logo: () => svg("0 0 24 24", '<path d="M12 2l1.7 5.2L19 9l-5.3 1.8L12 16l-1.7-5.2L5 9l5.3-1.8L12 2z"/><path d="M19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14z"/>'),
  dashboard: () => svg("0 0 24 24", '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>'),
  book: () => svg("0 0 24 24", '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H7a3 3 0 0 0-3 3V5.5z"/><path d="M4 19a3 3 0 0 1 3-3h13"/>'),
  chart: () => svg("0 0 24 24", '<path d="M4 19V5"/><path d="M4 19h16"/><path d="M7 15l4-4 3 3 5-7"/>'),
  chat: () => svg("0 0 24 24", '<path d="M21 12a8 8 0 0 1-8 8H7l-4 2 1.4-4.2A8 8 0 1 1 21 12z"/>'),
  bell: () => svg("0 0 24 24", '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>'),
  plus: () => svg("0 0 24 24", '<path d="M12 5v14"/><path d="M5 12h14"/>'),
  users: () => svg("0 0 24 24", '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'),
  file: () => svg("0 0 24 24", '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h6"/>'),
  clock: () => svg("0 0 24 24", '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  alert: () => svg("0 0 24 24", '<circle cx="12" cy="12" r="9"/><path d="M12 8v5"/><path d="M12 16h.01"/>'),
  check: () => svg("0 0 24 24", '<circle cx="12" cy="12" r="9"/><path d="M8 12l2.5 2.5L16 9"/>'),
  calendar: () => svg("0 0 24 24", '<rect x="3" y="4" width="18" height="17" rx="3"/><path d="M8 2v4"/><path d="M16 2v4"/><path d="M3 10h18"/><path d="M8 15h.01"/><path d="M12 15h.01"/><path d="M16 15h.01"/>'),
  megaphone: () => svg("0 0 24 24", '<path d="M3 11v3a2 2 0 0 0 2 2h2l4 4v-4h3l7 3V6l-7 3H5a2 2 0 0 0-2 2z"/><path d="M14 9v7"/>'),
  arrow: () => svg("0 0 24 24", '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>'),
  back: () => svg("0 0 24 24", '<path d="M19 12H5"/><path d="M11 18l-6-6 6-6"/>'),
  send: () => svg("0 0 24 24", '<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/>'),
  menu: () => svg("0 0 24 24", '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>'),
  x: () => svg("0 0 24 24", '<path d="M18 6L6 18"/><path d="M6 6l12 12"/>'),
  trophy: () => svg("0 0 24 24", '<path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M5 6H3v2a4 4 0 0 0 4 4"/><path d="M19 6h2v2a4 4 0 0 1-4 4"/>'),
  search: () => svg("0 0 24 24", '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>')
};

function svg(viewBox, paths) {
  return `<svg viewBox="${viewBox}" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

const ASSIGNMENT_TYPES = ["Essay", "Homework", "Quiz", "Project", "Lab", "Discussion", "Other"];
const CORE_NOTIFICATION_TYPES = new Set(["submission", "grade", "assignment"]);

const initialData = {
  currentRole: "teacher",
  currentUsers: { teacher: "t1", student: "s1" },
  users: {
    t1: { id: "t1", role: "teacher", firstName: "Ava", lastName: "Rivera", title: "Ms.", preferredName: "Ms. Rivera" },
    s1: { id: "s1", role: "student", firstName: "Ophir", lastName: "Pazz" }
  },
  classes: [
    { id: "c1", name: "English literature", subject: "English", grade: "11", code: "4LYRBU", teacherId: "t1", students: ["s1"] },
    { id: "c2", name: "math 101", subject: "math", grade: "8", code: "RCUR9V", teacherId: "t1", students: ["s1"] }
  ],
  assignments: [
    { id: "a1", classId: "c1", title: "bugs essay", category: "Essay", instructions: "Explain what bugs are the most poisonous and why.", rubric: "Use clear examples and explain your reasoning.", dueDate: "2026-05-29T23:39", points: 100, type: "Text or File" },
    { id: "a2", classId: "c1", title: "women assignmane t", category: "Essay", instructions: "Describe the essential roles women played in the reading.", rubric: "Use evidence from class notes.", dueDate: "2026-05-28T23:59", points: 100, type: "Text only" },
    { id: "a3", classId: "c1", title: "men essay", category: "Essay", instructions: "Write a short response comparing two characters.", rubric: "Be specific and organized.", dueDate: "2026-05-28T23:59", points: 100, type: "Text only" },
    { id: "a4", classId: "c1", title: "people essay", category: "Essay", instructions: "Summarize the central conflict.", rubric: "Include one quote.", dueDate: "2026-05-27T23:59", points: 100, type: "Text only" },
    { id: "a5", classId: "c1", title: "earnly essay", category: "Essay", instructions: "Explain the purpose and features of the essay.", rubric: "", dueDate: "2026-05-25T23:59", points: 100, type: "Text only" },
    { id: "a6", classId: "c2", title: "multiplication", category: "Homework", instructions: "Solve the multiplication problem and show your thinking.", rubric: "Show your work.", dueDate: "2026-05-29T23:59", points: 100, type: "Text only" },
    { id: "a7", classId: "c2", title: "2+2+2+2+2+3+6+9", category: "Homework", instructions: "Add the numbers and explain your method.", rubric: "Show your steps.", dueDate: "2026-05-28T23:59", points: 100, type: "Text or File" },
    { id: "a8", classId: "c2", title: "simple math", category: "Homework", instructions: "Complete the short math response.", rubric: "", dueDate: "2026-05-27T23:59", points: 100, type: "Text only" }
  ],
  submissions: [
    { id: "s-a1", assignmentId: "a1", studentId: "s1", status: "Submitted", submittedAt: "2026-05-28T03:44", text: "Some bugs can hurt you if you touch them or eat them. Poisonous bugs have fluids that make predators sick. Venomous bugs use stingers or sharp mouths to inject venom." },
    { id: "s-a2", assignmentId: "a2", studentId: "s1", status: "Returned", submittedAt: "2026-05-26T09:40", returnedAt: "2026-05-26T12:10", grade: 63, feedback: "Great job highlighting the essential roles. Next time, add more evidence from the text." },
    { id: "s-a3", assignmentId: "a3", studentId: "s1", status: "Returned", submittedAt: "2026-05-26T09:42", returnedAt: "2026-05-26T12:15", grade: 12, feedback: "This covers a thoughtful idea, but it needs much more detail and a clearer structure." },
    { id: "s-a4", assignmentId: "a4", studentId: "s1", status: "Returned", submittedAt: "2026-05-26T09:44", returnedAt: "2026-05-26T12:18", grade: 75, feedback: "Good start. Add stronger examples and tighten the conclusion." },
    { id: "s-a5", assignmentId: "a5", studentId: "s1", status: "Returned", submittedAt: "2026-05-26T09:48", returnedAt: "2026-05-26T12:21", grade: 50, feedback: "You explained the purpose, but several details were missing." },
    { id: "s-a6", assignmentId: "a6", studentId: "s1", status: "Returned", submittedAt: "2026-05-28T10:01", returnedAt: "2026-05-28T22:01", grade: 100, feedback: "Correct. Good job." },
    { id: "s-a7", assignmentId: "a7", studentId: "s1", status: "Submitted", submittedAt: "2026-05-28T22:27", text: "2 + 2 + 2 + 2 + 2 + 3 + 6 + 9 = 28" },
    { id: "s-a8", assignmentId: "a8", studentId: "s1", status: "Returned", submittedAt: "2026-05-26T09:55", returnedAt: "2026-05-26T12:25", grade: 40, feedback: "Great effort attempting a challenging problem. Review the operation carefully." }
  ],
  conversations: [
    { id: "m1", classId: "c1", teacherId: "t1", studentId: "s1", updatedAt: "2026-05-28T22:27" }
  ],
  messages: [
    { id: "msg1", conversationId: "m1", senderId: "s1", body: "hey I don't like my grade", createdAt: "2026-05-28T22:01", readBy: ["s1"] },
    { id: "msg2", conversationId: "m1", senderId: "t1", body: "Thanks for asking. Let's look at the rubric together and I can explain where the points came from.", createdAt: "2026-05-28T22:13", readBy: ["t1"] },
    { id: "msg3", conversationId: "m1", senderId: "s1", body: "can you show me what to fix first?", createdAt: "2026-05-28T22:27", readBy: ["s1"] }
  ],
  notifications: [
    { id: "n1", userId: "t1", type: "message", title: "New message from Ophir Pazz", body: "English literature · can you show me what to fix first?", target: { view: "messages", conversationId: "m1" }, createdAt: "2026-05-28T22:27", read: false },
    { id: "n2", userId: "s1", type: "message", title: "New message from Ms. Rivera", body: "English literature · Thanks for asking. Let's look at the rubric together...", target: { view: "messages", conversationId: "m1" }, createdAt: "2026-05-28T22:13", read: false },
    { id: "n3", userId: "s1", type: "grade", title: "Teacher notes ready", body: '"multiplication" — 100 pts', target: { view: "assignment", assignmentId: "a6", from: "dashboard" }, createdAt: "2026-05-28T22:01", read: false },
    { id: "n4", userId: "t1", type: "submission", title: "New work turned in", body: 'Ophir Pazz turned in "2+2+2+2+2+3+6+9"', target: { view: "assignment", assignmentId: "a7", from: "dashboard" }, createdAt: "2026-05-28T22:27", read: false }
  ],
  announcements: [
    { id: "ann1", classId: "c1", teacherId: "t1", title: "Essay reminder", body: "Please read the directions carefully before turning in your next essay.", createdAt: "2026-05-28T09:15" },
    { id: "ann2", classId: "c2", teacherId: "t1", title: "Show your work", body: "For math assignments, include the steps you used to get your answer.", createdAt: "2026-05-28T10:30" }
  ]
};

let state = {
  data: loadData(),
  view: "dashboard",
  params: {},
  back: null,
  mobileMenu: false,
  notificationsOpen: false,
  modal: null,
  success: null,
  toast: null,
  search: "",
  newAssignmentIndex: 0,
  teacherWorkExpanded: false,
  selectedConversationId: null,
  draftActivity: {}
};

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return normalizeData(JSON.parse(raw));
  } catch {}
  return structuredClone(initialData);
}

function normalizeData(data) {
  const next = data || {};
  if (!Array.isArray(next.announcements)) next.announcements = structuredClone(initialData.announcements);
  if (!Array.isArray(next.notifications)) next.notifications = [];
  if (!Array.isArray(next.conversations)) next.conversations = [];
  if (!Array.isArray(next.messages)) next.messages = [];
  if (Array.isArray(next.assignments)) {
    next.assignments = next.assignments.map((assignment) => ({
      ...assignment,
      rubricCriteria: Array.isArray(assignment.rubricCriteria) ? assignment.rubricCriteria : []
    }));
  }
  return next;
}

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
  } catch {}
}

function currentRole() {
  return state.data.currentRole;
}

function currentUser() {
  return state.data.users[state.data.currentUsers[currentRole()]];
}

function currentUserId() {
  return currentUser().id;
}

function teacherName(userId = "t1") {
  const user = state.data.users[userId];
  if (!user) return "Teacher";
  if (user.role === "teacher" && user.title && user.title !== "No title" && user.lastName) return `${user.title} ${user.lastName}`;
  return `${user.firstName || ""} ${user.lastName || ""}`.trim();
}

function studentName(userId = "s1") {
  const user = state.data.users[userId];
  if (!user) return "Student";
  return `${user.firstName || ""} ${user.lastName || ""}`.trim();
}

function initials(name) {
  return name.split(/\s+/).filter(Boolean).map((part) => part[0]).slice(0, 2).join("").toUpperCase() || "?";
}

function getClass(id) {
  return state.data.classes.find((item) => item.id === id);
}

function getAssignment(id) {
  return state.data.assignments.find((item) => item.id === id);
}

function getSubmission(assignmentId, studentId = "s1") {
  return state.data.submissions.find((item) => item.assignmentId === assignmentId && item.studentId === studentId);
}

function assignmentsForClass(classId) {
  return state.data.assignments.filter((item) => item.classId === classId);
}

function dateLabel(value, withTime = false) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const today = new Date("2026-05-28T12:00:00");
  const sameDay = date.toDateString() === today.toDateString();
  if (sameDay && !withTime) return "Today";
  const label = date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  if (!withTime) return label;
  return `${label}, ${date.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}`;
}

function timeLabel(value) {
  const date = new Date(value);
  return date.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
}

function assignmentStatus(assignment) {
  return assignmentStatusForStudent(assignment, currentRole() === "student" ? currentUserId() : "s1");
}

function assignmentStatusForStudent(assignment, studentId = "s1") {
  const submission = getSubmission(assignment.id, studentId);
  if (submission?.status === "Returned") return "Returned";
  if (submission?.status === "Submitted") return "Submitted";
  const today = new Date("2026-05-28T12:00:00");
  const due = new Date(assignment.dueDate);
  if (due.toDateString() === today.toDateString()) return "Due Today";
  if (due < today) return "Overdue";
  return "Active";
}

function statusClass(status) {
  if (status === "Returned") return "green";
  if (status === "Submitted" || status === "Active") return "blue";
  if (status === "Due Today") return "yellow";
  if (status === "Overdue" || status === "Missing") return "red";
  return "blue";
}

function gradeClass(grade) {
  if (grade >= 76) return "green";
  if (grade >= 60) return "yellow";
  return "red";
}

function gradePill(grade, points = 100) {
  if (grade === undefined || grade === null) return `<span class="muted">No score yet</span>`;
  return `<span class="grade-pill ${gradeClass(grade)}">${grade}<span class="grade-total">/${points}</span></span>`;
}

function assignmentTypeLabel(assignment) {
  if (assignment?.category) return assignment.category;
  return assignment?.title?.toLowerCase().includes("essay") ? "Essay" : "Homework";
}

function defaultRubricCriteria() {
  return [
    { name: "Understanding", description: "Shows a clear understanding of the assignment.", points: 40 },
    { name: "Evidence", description: "Uses details, examples, or work to support the answer.", points: 40 },
    { name: "Clarity", description: "Work is organized and easy to follow.", points: 20 }
  ];
}

function rubricCriteriaForAssignment(assignment) {
  if (Array.isArray(assignment.rubricCriteria) && assignment.rubricCriteria.length) {
    return assignment.rubricCriteria
      .map((criterion, index) => ({
        name: criterion.name || `Criterion ${index + 1}`,
        description: criterion.description || "",
        points: Number(criterion.points) || 0
      }))
      .filter((criterion) => criterion.name || criterion.description || criterion.points);
  }
  if (assignment.rubric) {
    return [{ name: "Grading guide", description: assignment.rubric, points: Number(assignment.points) || 0 }];
  }
  return [];
}

function rubricTotal(criteria) {
  return criteria.reduce((sum, criterion) => sum + (Number(criterion.points) || 0), 0);
}

function renderRubricCriterionRow(index, criterion = {}) {
  return `
    <div class="rubric-criterion-row">
      <div class="rubric-row-head">
        <span data-rubric-number>Criterion ${index}</span>
        <button class="linkish danger-link" type="button" data-action="remove-rubric-criterion">Remove</button>
      </div>
      <div class="form-row">
        <label>Name<input name="rubricName" placeholder="Understanding" value="${escapeHtml(criterion.name || "")}" /></label>
        <label>Points<input name="rubricPoints" type="number" min="0" step="1" value="${Number(criterion.points) || 0}" /></label>
      </div>
      <label>Description<textarea class="short-textarea" name="rubricDescription" placeholder="What should strong work show?">${escapeHtml(criterion.description || "")}</textarea></label>
    </div>
  `;
}

function parseRubricCriteria(form) {
  const formData = new FormData(form);
  const names = formData.getAll("rubricName");
  const descriptions = formData.getAll("rubricDescription");
  const points = formData.getAll("rubricPoints");
  return names
    .map((name, index) => {
      const rawName = String(name || "").trim();
      const description = String(descriptions[index] || "").trim();
      const pointValue = Number(points[index]) || 0;
      return {
        rawName,
        name: rawName || `Criterion ${index + 1}`,
        description,
        points: pointValue
      };
    })
    .filter((criterion) => criterion.rawName || criterion.description || criterion.points)
    .map(({ rawName, ...criterion }) => criterion);
}

function renderStructuredRubric(assignment, mode = "detail") {
  const criteria = rubricCriteriaForAssignment(assignment);
  if (!criteria.length) return "";
  const total = rubricTotal(criteria);
  const matches = total === Number(assignment.points);
  return `
    <div class="rubric-card ${mode === "compact" ? "compact-rubric" : ""}">
      <div class="rubric-display-head">
        <div>
          <div class="review-kicker">Rubric</div>
          <h3>What this is graded on</h3>
        </div>
        <span class="status ${matches ? "green" : "yellow"}">${total}/${assignment.points} pts</span>
      </div>
      <div class="rubric-display-list">
        ${criteria.map((criterion) => `
          <div class="rubric-display-row">
            <div>
              <strong>${escapeHtml(criterion.name)}</strong>
              ${criterion.description ? `<p>${escapeHtml(criterion.description)}</p>` : ""}
            </div>
            <span>${criterion.points} pts</span>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

function simpleStatusLabel(status, audience = currentRole()) {
  const labels = {
    Returned: "Completed",
    Submitted: "Turned In",
    Missing: "Not Turned In",
    Active: "Open",
    "Due Today": "Due Today",
    Overdue: "Late"
  };
  return labels[status] || status;
}

function statusPill(status, audience = currentRole()) {
  return `<span class="status ${statusClass(status)}">${escapeHtml(simpleStatusLabel(status, audience))}</span>`;
}

function statCard(iconHtml, color, value, label, note = "") {
  return `
    <div class="stat-card">
      <div class="stat-icon ${color}">${iconHtml}</div>
      <div>
        <div class="stat-number">${escapeHtml(value)}</div>
        <div class="stat-label">${escapeHtml(label)}</div>
        ${note ? `<div class="muted" style="font-size:13px;font-weight:800;margin-top:5px;">${escapeHtml(note)}</div>` : ""}
      </div>
    </div>
  `;
}

function render() {
  const app = document.getElementById("app");
  app.innerHTML = `
    <div class="app-shell">
      ${renderSidebar()}
      <div class="main-wrap">
        ${renderMobileHeader()}
        <main class="page">
          ${renderCurrentView()}
        </main>
      </div>
      ${state.notificationsOpen ? renderNotifications() : ""}
      ${state.modal ? renderModal() : ""}
      ${state.success ? renderSuccessModal() : ""}
      ${state.toast ? `<div class="toast">${escapeHtml(state.toast)}</div>` : ""}
    </div>
  `;
}

function renderSidebar() {
  const navItems = currentRole() === "teacher"
    ? [
        ["dashboard", "Queue", icon.dashboard()],
        ["classes", "My Classes", icon.book()],
        ["gradebook", "Gradebook", icon.trophy()]
      ]
    : [
        ["dashboard", "Home", icon.dashboard()],
        ["classes", "My Classes", icon.book()],
        ["gradebook", "Gradebook", icon.trophy()],
        ["progress", "My Scores", icon.chart()]
      ];
  return `
    <aside class="sidebar ${state.mobileMenu ? "open" : ""}">
      <div class="brand-mark">${icon.logo()}</div>
      <nav class="nav-stack">
        ${navItems.map(([view, label, iconHtml]) => `
          <button class="nav-item ${state.view === view ? "active" : ""}" data-action="nav" data-view="${view}">
            ${iconHtml}<span>${label}</span>
          </button>
        `).join("")}
      </nav>
      <div class="nav-spacer"></div>
      <div class="profile-actions">
        <div class="profile-dot" title="${escapeHtml(displayName(currentUser()))}">${initials(displayName(currentUser()))}</div>
        <button class="button ghost sidebar-mini-action" data-action="switch-role" title="${currentRole() === "teacher" ? "Switch to Student" : "Switch to Teacher"}">
          ${currentRole() === "teacher" ? "Student" : "Teacher"}
        </button>
        <button class="button ghost sidebar-mini-action" data-action="reset-demo" title="Reset Demo">Reset</button>
      </div>
    </aside>
  `;
}

function renderMobileHeader() {
  return `
    <header class="mobile-header">
      <button class="icon-button" data-action="toggle-menu" aria-label="Open menu">${icon.menu()}</button>
      <div class="mobile-brand"><div class="brand-mark">${icon.logo()}</div> GradeFlow AI</div>
      <button class="icon-button" data-action="toggle-notifications" aria-label="Notifications">
        ${icon.bell()}${unreadCount() ? `<span class="badge-count">${unreadCount()}</span>` : ""}
      </button>
    </header>
  `;
}

function displayName(user) {
  if (user.role === "teacher") return teacherName(user.id);
  return user.firstName || studentName(user.id);
}

function renderCurrentView() {
  const map = {
    dashboard: currentRole() === "teacher" ? renderTeacherDashboard : renderStudentDashboard,
    classes: currentRole() === "teacher" ? renderTeacherClasses : renderStudentClasses,
    class: renderClassDetail,
    assignment: renderAssignmentDetail,
    gradebook: renderGradebook,
    progress: renderProgress
  };
  return (map[state.view] || map.dashboard)();
}

function pageHeader(title, subhead, action = "") {
  return `
    <div class="page-header">
      <div>
        <h1>${escapeHtml(title)}</h1>
        ${subhead ? `<p class="subhead">${escapeHtml(subhead)}</p>` : ""}
      </div>
      ${action}
    </div>
  `;
}

function renderTeacherDashboard() {
  const stats = teacherStats();
  const queueItems = teacherQueueItems();
  const recent = returnedSubmissions().slice(0, 4);
  const aiSignals = queueItems.filter((item) => item.analysis.concernClass !== "green").length;
  const actions = `
    <div class="header-actions">
      <button class="button primary" data-action="open-modal" data-modal="assignment">${icon.plus()} Create Assignment</button>
    </div>
  `;
  return `
    ${pageHeader("Grading Queue", "Review submitted work with AI support. You decide every score.", actions)}
    <div class="grid stats-grid">
      ${statCard(icon.clock(), stats.needsReview ? "yellow" : "gray", stats.needsReview, "Ungraded")}
      ${statCard(icon.alert(), aiSignals ? "red" : "gray", aiSignals, "AI Signals")}
      ${statCard(icon.check(), "green", returnedSubmissions().length, "Graded")}
      ${statCard(icon.file(), "blue", stats.assignments, "Assignments")}
    </div>
    ${renderQueueNewest(queueItems[0])}
    <section class="section">
      <div class="section-heading"><h2>All Submitted Work</h2><span class="muted">${queueItems.length} ${queueItems.length === 1 ? "item" : "items"} waiting</span></div>
      <div class="card list-card">
        ${queueItems.length ? queueItems.map(renderQueueRow).join("") : `<div class="empty" style="border:0;"><div>${icon.check()}<p><strong>No work waiting</strong></p><p>New student submissions will appear here first.</p></div></div>`}
      </div>
    </section>
    <section class="section">
      <div class="section-heading"><h2>Recently Graded</h2><button class="linkish" data-action="nav" data-view="gradebook">Open Gradebook ${icon.arrow()}</button></div>
      <div class="card list-card">
        ${recent.length ? recent.map((submission) => renderReturnedRow(submission, true)).join("") : `<div class="empty" style="border:0;"><div>${icon.trophy()}<p><strong>No grades yet</strong></p><p>Graded work will show here after you submit scores.</p></div></div>`}
      </div>
    </section>
  `;
}

function teacherQueueItems() {
  return teacherStats().needsReviewItems
    .map((submission) => {
      const assignment = getAssignment(submission.assignmentId);
      const klass = assignment ? getClass(assignment.classId) : null;
      if (!assignment || !klass) return null;
      return {
        submission,
        assignment,
        klass,
        analysis: analyzeAiWritingSignals(submission.text || "", assignment, submission)
      };
    })
    .filter(Boolean);
}

function renderQueueNewest(item) {
  if (!item) {
    return `
      <section class="section" style="margin-top:0;">
        <div class="card queue-hero queue-empty">
          <div class="queue-hero-main">
            <div class="submitted-work-icon">${icon.check()}</div>
            <div>
              <div class="new-label">Queue clear</div>
              <h2>You're all caught up &#127881;</h2>
              <p>No submissions currently need review.</p>
            </div>
          </div>
          <button class="button soft" data-action="nav" data-view="gradebook">Open Gradebook</button>
        </div>
      </section>
    `;
  }

  const followUp = item.analysis.followUps[0] || "Ask one quick follow-up question if needed.";
  return `
    <section class="section queue-top" style="margin-top:0;">
      <div class="card queue-hero">
        <div class="queue-hero-main">
          <div class="submitted-work-icon">${icon.file()}</div>
          <div>
            <div class="new-label">Newest submission</div>
            <h2>${escapeHtml(item.assignment.title)}</h2>
            <p>${studentName(item.submission.studentId)} · ${escapeHtml(item.klass.name)} · Turned in ${dateLabel(item.submission.submittedAt, true)}</p>
          </div>
        </div>
        <div class="queue-signal">
          <span class="status ${item.analysis.concernClass}">${escapeHtml(item.analysis.concern)}</span>
          <p>${escapeHtml(followUp)}</p>
        </div>
        <button class="button primary" data-action="open-assignment" data-assignment-id="${item.assignment.id}" data-from="dashboard">Grade Now</button>
      </div>
    </section>
  `;
}

function renderQueueRow(item) {
  const followUp = item.analysis.followUps[0] || "Check the work before scoring.";
  return `
    <div class="row clickable queue-row" data-action="open-assignment" data-assignment-id="${item.assignment.id}" data-from="dashboard">
      <div class="avatar">${initials(studentName(item.submission.studentId))}</div>
      <div>
        <div class="row-title">${studentName(item.submission.studentId)}</div>
        <div class="row-sub">${escapeHtml(item.assignment.title)} · ${escapeHtml(item.klass.name)} · ${dateLabel(item.submission.submittedAt, true)}</div>
        <div class="row-note">${escapeHtml(followUp)}</div>
      </div>
      <div class="queue-row-action">
        <span class="status ${item.analysis.concernClass}">${escapeHtml(item.analysis.concern)}</span>
        <button class="linkish" data-action="open-assignment" data-assignment-id="${item.assignment.id}" data-from="dashboard">Grade ${icon.arrow()}</button>
      </div>
    </div>
  `;
}

function renderTeacherTodayPanel(stats) {
  return `
    <section class="section" style="margin-top:0;">
      <div class="section-heading"><h2>Today</h2><button class="linkish" data-action="nav" data-view="classes">My Classes ${icon.arrow()}</button></div>
      <div class="grid dashboard-grid">
        ${renderTeacherNewWorkCard(stats.needsReviewItems)}
        <div class="card focus-card">
          <div class="avatar">${icon.chart()}</div>
          <div>
            <h3>Class support</h3>
            <p class="muted">English literature has the lowest average score.</p>
          </div>
          <button class="button soft" data-action="nav" data-view="dashboard">Open Queue</button>
        </div>
      </div>
    </section>
  `;
}

function renderTeacherNewWorkCard(items) {
  if (!items.length) {
    return `
      <div class="card focus-card submitted-work-card">
        <div class="avatar">${icon.check()}</div>
        <div>
          <div class="new-label">All clear</div>
          <h3>No new work turned in</h3>
          <p class="muted">You are caught up right now.</p>
        </div>
        <button class="button soft" data-action="nav" data-view="gradebook">Open Gradebook</button>
      </div>
    `;
  }

  const latest = items[0];
  const latestAssignment = getAssignment(latest.assignmentId);
  const latestClass = getClass(latestAssignment.classId);
  const expanded = state.teacherWorkExpanded;
  return `
    <div class="card submitted-work-card ${expanded ? "expanded" : ""}" data-action="toggle-teacher-work-list">
      <div class="submitted-work-summary">
        <div class="submitted-work-icon">${icon.file()}</div>
        <div>
          <div class="new-label">New work turned in</div>
          <h3>${items.length} ${items.length === 1 ? "assignment" : "assignments"} ready to grade</h3>
          <p>${studentName(latest.studentId)} turned in ${escapeHtml(latestAssignment.title)} · ${escapeHtml(latestClass.name)}</p>
        </div>
      </div>
      <div class="submitted-work-actions">
        <span class="assignment-count">${items.length} new</span>
        <button class="button soft" data-action="toggle-teacher-work-list">${expanded ? "Hide list" : "Show list"}</button>
      </div>
      ${expanded ? `
        <div class="submitted-work-list">
          ${items.map((submission) => {
            const assignment = getAssignment(submission.assignmentId);
            const klass = getClass(assignment.classId);
            return `
              <div class="row clickable" data-action="open-assignment" data-assignment-id="${assignment.id}" data-from="dashboard">
                <div class="avatar">${initials(studentName(submission.studentId))}</div>
                <div>
                  <div class="row-title">${studentName(submission.studentId)}</div>
                  <div class="row-sub">${escapeHtml(assignment.title)} · ${escapeHtml(klass.name)} · ${dateLabel(submission.submittedAt, true)}</div>
                </div>
                <span class="status blue">Grade</span>
              </div>
            `;
          }).join("")}
        </div>
      ` : ""}
    </div>
  `;
}

function renderTeacherWorkToCheck(items) {
  if (!items.length) return "";
  return `
    <section class="section" style="margin-top:0;">
      <div class="section-heading"><h2>Work to Check</h2><button class="linkish" data-action="nav" data-view="dashboard">Queue ${icon.arrow()}</button></div>
      <div class="card list-card">
        ${items.slice(0, 3).map((submission) => {
          const assignment = getAssignment(submission.assignmentId);
          const klass = getClass(assignment.classId);
          return `
            <div class="row clickable" data-action="open-assignment" data-assignment-id="${assignment.id}" data-from="dashboard">
              <div class="avatar">${initials(studentName(submission.studentId))}</div>
              <div><div class="row-title">${studentName(submission.studentId)}</div><div class="row-sub">${assignment.title} · ${klass.name}</div></div>
              <span class="status blue">Check Work</span>
            </div>
          `;
        }).join("")}
      </div>
    </section>
  `;
}

function renderStudentDashboard() {
  const stats = studentStats();
  const classes = state.data.classes.filter((item) => item.students.includes(currentUserId()));
  const feedback = returnedSubmissions().slice(0, 3);
  const newAssignments = studentOpenAssignments();
  return `
    ${pageHeader(`Hey, ${currentUser().firstName}`, "Thursday, May 28", `<button class="button" data-action="open-modal" data-modal="join">${icon.plus()} Join Class</button>`)}
    <div class="grid stats-grid">
      ${statCard(icon.book(), "blue", stats.classes, "My Classes")}
      ${statCard(icon.file(), stats.dueSoon ? "yellow" : "gray", stats.dueSoon, "New Assignments")}
      ${statCard(icon.alert(), "gray", stats.missing, "Not Turned In")}
      ${statCard(icon.check(), "green", stats.returned, "Completed")}
    </div>
    ${renderStudentNewAssignmentPanel(newAssignments)}
    <section class="section">
      <div class="section-heading"><h2>My Classes</h2><button class="linkish" data-action="nav" data-view="classes">All ${icon.arrow()}</button></div>
      <div class="grid class-grid">${classes.map(renderStudentClassCard).join("")}</div>
    </section>
    <section class="section">
      <div class="section-heading"><h2>Teacher Notes</h2><button class="linkish" data-action="nav" data-view="progress">My Scores ${icon.arrow()}</button></div>
      <div class="card list-card">${feedback.map((submission) => renderReturnedRow(submission, false)).join("")}</div>
    </section>
  `;
}

function studentOpenAssignments() {
  const studentId = currentUserId();
  const enrolled = enrolledClasses();
  return state.data.assignments
    .filter((assignment) => enrolled.some((klass) => klass.id === assignment.classId))
    .filter((assignment) => ["Active", "Due Today"].includes(assignmentStatus(assignment)) && !getSubmission(assignment.id, studentId))
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
}

function enrolledClasses() {
  return state.data.classes.filter((item) => item.students.includes(currentUserId()));
}

function renderStudentNewAssignmentPanel(assignments) {
  if (!assignments.length) return "";
  const index = Math.min(state.newAssignmentIndex, assignments.length - 1);
  const assignment = assignments[index];
  const klass = getClass(assignment.classId);
  return `
    <section class="section" style="margin-top:0;">
      <div class="new-assignment-card card">
        <div class="new-assignment-top">
          <div class="new-assignment-icon">${icon.file()}</div>
          <div>
            <div class="new-label">New assignment</div>
            <h2>${escapeHtml(assignment.title)}</h2>
            <p>${escapeHtml(klass.name)} · Due ${dateLabel(assignment.dueDate, true)}</p>
          </div>
        </div>
        <div class="new-assignment-actions">
          <button class="icon-button carousel-btn" data-action="prev-new-assignment" aria-label="Previous assignment" ${assignments.length <= 1 ? "disabled" : ""}>${icon.back()}</button>
          <span class="assignment-count">${index + 1} / ${assignments.length}</span>
          <button class="icon-button carousel-btn" data-action="next-new-assignment" aria-label="Next assignment" ${assignments.length <= 1 ? "disabled" : ""}>${icon.arrow()}</button>
          <button class="button primary" data-action="open-assignment" data-assignment-id="${assignment.id}" data-from="dashboard">Open</button>
        </div>
      </div>
    </section>
  `;
}

function teacherStats() {
  const assignments = state.data.assignments;
  const needsReviewItems = state.data.submissions
    .filter((item) => item.status === "Submitted")
    .sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));
  return {
    classes: state.data.classes.length,
    students: new Set(state.data.classes.flatMap((item) => item.students)).size,
    assignments: assignments.length,
    needsReview: needsReviewItems.length,
    needsReviewItems
  };
}

function studentStats() {
  const studentId = currentUserId();
  const enrolled = state.data.classes.filter((item) => item.students.includes(studentId));
  const submissions = state.data.submissions.filter((item) => item.studentId === studentId);
  const dueSoon = state.data.assignments.filter((assignment) => enrolled.some((klass) => klass.id === assignment.classId) && ["Active", "Due Today"].includes(assignmentStatus(assignment)) && !getSubmission(assignment.id, studentId)).length;
  return {
    classes: enrolled.length,
    dueSoon,
    missing: state.data.assignments.filter((assignment) => assignmentStatus(assignment) === "Overdue" && !getSubmission(assignment.id, studentId)).length,
    returned: submissions.filter((item) => item.status === "Returned").length
  };
}

function nextAssignment(classId) {
  return assignmentsForClass(classId).find((assignment) => assignmentStatus(assignment) !== "Returned") || assignmentsForClass(classId)[0];
}

function renderTeacherClassCard(klass) {
  const next = nextAssignment(klass.id);
  return `
    <article class="card class-card" data-action="open-class" data-class-id="${klass.id}">
      <div class="class-title-row">
        <div class="class-title"><span class="dot"></span><div><h3>${escapeHtml(klass.name)}</h3><div class="muted">${escapeHtml(klass.subject)} · ${escapeHtml(klass.grade)}</div></div></div>
        <span class="pill">${escapeHtml(klass.code)}</span>
      </div>
      <div class="meta-row" style="margin-top:24px;"><span>${icon.users()} ${klass.students.length} student</span><span>${icon.file()} ${assignmentsForClass(klass.id).length} assignments</span></div>
      <div class="next-row"><span>${icon.clock()} ${escapeHtml(next?.title || "No assignments yet")}</span><strong>${next ? dateLabel(next.dueDate) : ""}</strong></div>
    </article>
  `;
}

function renderStudentClassCard(klass) {
  const next = nextAssignment(klass.id);
  const completed = assignmentsForClass(klass.id).filter((assignment) => getSubmission(assignment.id, currentUserId())).length;
  const total = assignmentsForClass(klass.id).length;
  return `
    <article class="card class-card" data-action="open-class" data-class-id="${klass.id}">
      <div class="class-title"><span class="dot"></span><div><h3>${escapeHtml(klass.name)}</h3><div class="muted">${escapeHtml(klass.subject)}</div></div></div>
      <div class="meta-row" style="margin-top:24px;"><span class="status green">${completed === total ? "All turned in" : `${completed}/${total} done`}</span></div>
      <div class="next-row"><span>${icon.clock()} ${escapeHtml(next?.title || "No classwork yet")}</span><strong>${next ? dateLabel(next.dueDate) : ""}</strong></div>
    </article>
  `;
}

function returnedSubmissions() {
  return state.data.submissions
    .filter((item) => item.status === "Returned")
    .sort((a, b) => new Date(b.returnedAt) - new Date(a.returnedAt));
}

function renderReturnedRow(submission, teacherView) {
  const assignment = getAssignment(submission.assignmentId);
  const klass = getClass(assignment.classId);
  return `
    <div class="row clickable" data-action="open-assignment" data-assignment-id="${assignment.id}" data-from="${teacherView ? "dashboard" : "progress"}">
      <div class="avatar">${teacherView ? initials(studentName(submission.studentId)) : icon.check()}</div>
      <div>
        <div class="row-title">${teacherView ? studentName(submission.studentId) : escapeHtml(assignment.title)}</div>
        <div class="row-sub">${teacherView ? escapeHtml(assignment.title) : escapeHtml(klass.name)}</div>
      </div>
      <div style="text-align:right;">${gradePill(submission.grade, assignment.points)}<div class="row-sub" style="margin-top:6px;">${dateLabel(submission.returnedAt)}</div></div>
    </div>
  `;
}

function renderTeacherClasses() {
  const stats = teacherStats();
  return `
    ${pageHeader("My Classes", "Manage class codes, students, and assignments.", `<button class="button primary" data-action="open-modal" data-modal="class">${icon.plus()} New Class</button>`)}
    <div class="card class-admin-summary">
      <div>
        <div class="row-title">${stats.classes} classes</div>
        <div class="row-sub">${stats.students} students · ${stats.assignments} assignments</div>
      </div>
      <div class="row-sub">Class codes are shown on each card.</div>
    </div>
    <div class="grid class-grid">${state.data.classes.map(renderTeacherClassCard).join("")}</div>
  `;
}

function renderStudentClasses() {
  const classes = state.data.classes.filter((item) => item.students.includes(currentUserId()));
  return `
    ${pageHeader("My Classes", "Classes you joined.", `<button class="button primary" data-action="open-modal" data-modal="join">${icon.plus()} Join Class</button>`)}
    ${classes.length ? `<div class="grid class-grid">${classes.map(renderStudentClassCard).join("")}</div>` : `<div class="empty"><div>${icon.book()}<p><strong>No classes yet</strong></p><p>Ask your teacher for a class code to join.</p><button class="button primary" data-action="open-modal" data-modal="join">${icon.plus()} Join a Class</button></div></div>`}
  `;
}

function renderClassDetail() {
  const klass = getClass(state.params.classId);
  if (!klass) return `<div class="empty">Class not found.</div>`;
  const assignments = assignmentsForClass(klass.id);
  return `
    <button class="back-button" data-action="back">${icon.back()} Back to ${currentRole() === "teacher" ? "Classes" : "My Classes"}</button>
    <div class="detail-head">
      <div>
        <h1>${escapeHtml(klass.name)}</h1>
        <p class="subhead">${escapeHtml(klass.subject)} · ${escapeHtml(klass.grade)} · ${teacherName(klass.teacherId)}</p>
        <div class="meta-row" style="margin-top:26px;"><span>${icon.users()} ${klass.students.length} student</span><span>${icon.file()} ${assignments.length} assignments</span></div>
      </div>
      ${currentRole() === "teacher" ? `<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end;"><span class="pill">${klass.code}</span><button class="button primary" data-action="open-modal" data-modal="assignment" data-class-id="${klass.id}">${icon.plus()} New Assignment</button></div>` : ""}
    </div>
    <section class="section">
      <h2>${currentRole() === "teacher" ? "Assignments" : "Classwork"}</h2>
      <div class="card list-card">
        ${assignments.map((assignment) => renderAssignmentRow(assignment)).join("")}
      </div>
    </section>
  `;
}

function renderAssignmentRow(assignment) {
  const status = assignmentStatus(assignment);
  const submission = getSubmission(assignment.id);
  const typeLabel = assignmentTypeLabel(assignment);
  const right = currentRole() === "teacher"
    ? `<span class="status ${submission?.status === "Submitted" ? "green" : "blue"}">${submission?.status === "Submitted" ? "1 turned in" : submission?.status ? simpleStatusLabel(submission.status, "teacher") : "No work yet"}</span>`
    : statusPill(status);
  return `
    <div class="row clickable" data-action="open-assignment" data-assignment-id="${assignment.id}" data-from="class">
      <div class="avatar">${icon.file()}</div>
      <div><div class="row-title">${escapeHtml(assignment.title)}</div><div class="row-sub">${escapeHtml(typeLabel)} · ${status === "Due Today" || status === "Overdue" ? `<span style="color:${status === "Overdue" ? "var(--red)" : "var(--yellow)"}">${simpleStatusLabel(status)}${status === "Overdue" ? " · " + dateLabel(assignment.dueDate) : ""}</span>` : dateLabel(assignment.dueDate)} · ${assignment.points} pts</div></div>
      ${right}
    </div>
  `;
}

function renderAssignmentDetail() {
  const assignment = getAssignment(state.params.assignmentId);
  if (!assignment) return `<div class="empty">Assignment not found.</div>`;
  const klass = getClass(assignment.classId);
  const submission = getSubmission(assignment.id);
  const status = assignmentStatus(assignment);
  const backLabel = state.back?.label || (currentRole() === "teacher" ? "Back to Class" : "Back");
  return `
    <button class="back-button" data-action="back">${icon.back()} ${escapeHtml(backLabel)}</button>
    <div class="card" style="padding:32px;margin-bottom:28px;">
      <div class="detail-head">
        <div>
          <h1>${escapeHtml(assignment.title)}</h1>
          <div class="meta-row">
            <span class="pill">${icon.clock()} Due: ${dateLabel(assignment.dueDate, true)}</span>
            <span class="pill">${escapeHtml(assignmentTypeLabel(assignment))}</span>
            <span class="pill">${assignment.points} pts</span>
            ${statusPill(status)}
          </div>
        </div>
        ${currentRole() === "student" ? "" : ""}
      </div>
      <div class="info-block assignment-info"><h3>Directions</h3><p>${escapeHtml(assignment.instructions)}</p></div>
      ${renderStructuredRubric(assignment)}
    </div>
    ${currentRole() === "teacher" ? renderTeacherAssignmentDetail(assignment, submission) : renderStudentAssignmentDetail(assignment, submission)}
  `;
}

function renderStudentAssignmentDetail(assignment, submission) {
  if (submission?.status === "Returned") {
    return `
      <div class="card" style="padding:32px;margin-bottom:28px;">
        <div class="detail-head"><h2>Your Work</h2>${statusPill("Returned")}</div>
        <div class="info-block">${escapeHtml(submission.text || "File turned in")}</div>
      </div>
      <div class="card review-card" style="padding:32px;">
        <div class="detail-head"><h2>${icon.trophy()} Teacher Notes</h2><span class="status green">Completed</span></div>
        <div class="review-score">${submission.grade}<span style="font-size:32px;opacity:.65;"> / ${assignment.points} pts</span></div>
        <div class="progress-bar" style="margin:26px 0 10px;"><div class="progress-fill ${gradeClass(submission.grade)}" style="width:${submission.grade}%;"></div></div>
        <p class="muted" style="font-weight:850;">${submission.grade}% score</p>
        <h3>Notes</h3>
        <div class="info-block" style="background:white;">${escapeHtml(submission.feedback)}</div>
      </div>
    `;
  }
  if (submission?.status === "Submitted") {
    return `
      <div class="card" style="padding:32px;">
        <div class="detail-head"><h2>Your Work</h2>${statusPill("Submitted")}</div>
        <div class="info-block">${escapeHtml(submission.text || "File turned in")}</div>
      </div>
    `;
  }
  return `
    <div class="card" style="padding:32px;">
      <h2>Your Work</h2>
      <textarea id="student-work" data-assignment-id="${assignment.id}" placeholder="Write or paste here..."></textarea>
      <button class="button primary" data-action="submit-work" data-assignment-id="${assignment.id}" style="margin-top:16px;">Turn In Work</button>
    </div>
  `;
}

function renderTeacherAssignmentDetail(assignment, submission) {
  return `
    <section class="section" style="margin-top:0;">
      <div class="section-heading"><h2>Student Work</h2><span class="muted">${submission ? "1 total" : "0 total"}</span></div>
      <div class="card list-card">
        ${submission ? `
          <div class="row clickable" data-action="open-modal" data-modal="review" data-assignment-id="${assignment.id}">
            <div class="avatar">${initials(studentName(submission.studentId))}</div>
            <div><div class="row-title">${studentName(submission.studentId)}</div><div class="row-sub">Turned in ${dateLabel(submission.submittedAt, true)}</div></div>
            ${submission.status === "Returned" ? gradePill(submission.grade, assignment.points) : `<span class="status blue">Check Work</span>`}
          </div>
        ` : `<div class="empty"><div>${icon.file()}<p><strong>No work turned in yet</strong></p><p>Student work will appear here.</p></div></div>`}
      </div>
    </section>
  `;
}

function renderAnalytics() {
  if (currentRole() !== "teacher") return `<div class="empty">This page is for teachers only.</div>`;
  const avg = average(returnedSubmissions().map((item) => item.grade));
  const needsReview = teacherStats().needsReviewItems;
  return `
    ${pageHeader("Class Insights", "See who needs help and what to check next.", `<div style="display:flex;gap:10px;flex-wrap:wrap;"><select><option>All Classes</option></select><select><option>All Time</option><option>Last 30 days</option><option>Last 7 days</option></select></div>`)}
    <div class="grid stats-grid">
      ${statCard(icon.chart(), avg < 60 ? "red" : "green", `${avg}%`, "Average Score")}
      ${statCard(icon.file(), "blue", "100%", "Turned In")}
      ${statCard(icon.clock(), "gray", needsReview.length, "Work to Check")}
      ${statCard(icon.alert(), "gray", "0", "Not Turned In")}
    </div>
    <section class="section">
      <h2>Needs Help</h2>
      <div class="card list-card">
        <div class="row clickable" data-action="open-class" data-class-id="c1">
          <div class="avatar" style="background:var(--red-soft);color:var(--red);">${icon.chart()}</div>
          <div><div class="row-title">English literature has the lowest average score (50%)</div><div class="row-sub">A quick check-in may help.</div></div>
          <span class="linkish">View class ${icon.arrow()}</span>
        </div>
      </div>
    </section>
    <section class="section">
      <h2>Class Scores</h2>
      <div class="card list-card">${state.data.classes.map((klass) => renderClassPerformance(klass)).join("")}</div>
    </section>
    <section class="section">
      <h2>Assignment Scores</h2>
      <div class="card list-card">${state.data.assignments.map((assignment) => renderAssignmentPerformance(assignment)).join("")}</div>
    </section>
    <section class="section analytics-grid grid">
      <div>${renderGradeDistribution()}</div>
      <div>${renderAiSupport()}</div>
    </section>
    <section class="section">
      <h2>Students to Support</h2>
      <p class="subhead" style="font-size:19px;margin-bottom:18px;">Students who may need a quick check-in.</p>
      <div class="card list-card">
        <div class="row clickable" data-action="nav" data-view="dashboard">
          <div class="avatar">${initials(studentName("s1"))}</div>
          <div><div class="row-title">${studentName("s1")}</div><span class="status red">May need help</span></div>
          ${gradePill(avg, 100)}
        </div>
      </div>
    </section>
  `;
}

function renderGradebook() {
  return currentRole() === "teacher" ? renderTeacherGradebook() : renderStudentGradebook();
}

function renderTeacherGradebook() {
  const rows = teacherGradebookRows();
  const graded = rows.filter((row) => row.submission?.status === "Returned");
  const waiting = rows.filter((row) => row.submission?.status === "Submitted");
  const notTurnedIn = rows.filter((row) => !row.submission && assignmentStatusForStudent(row.assignment, row.studentId) === "Overdue");
  const avg = average(graded.map((row) => row.submission.grade));
  return `
    ${pageHeader("Gradebook", "Scores, missing work, and work to check.", `<button class="button primary" data-action="open-modal" data-modal="assignment">${icon.plus()} Create Assignment</button>`)}
    <div class="grid stats-grid">
      ${statCard(icon.chart(), avg < 60 ? "red" : "green", `${avg}%`, "Class Average")}
      ${statCard(icon.check(), "green", graded.length, "Graded")}
      ${statCard(icon.clock(), waiting.length ? "yellow" : "gray", waiting.length, "Need Grade")}
      ${statCard(icon.alert(), notTurnedIn.length ? "red" : "gray", notTurnedIn.length, "Not Turned In")}
    </div>
    <section class="section">
      <div class="section-heading"><h2>By Class</h2><button class="linkish" data-action="nav" data-view="dashboard">Open Queue ${icon.arrow()}</button></div>
      <div class="card list-card">${state.data.classes.map((klass) => renderClassPerformance(klass)).join("")}</div>
    </section>
    <section class="section">
      <div class="section-heading"><h2>Student Work</h2><span class="muted">${rows.length} items</span></div>
      <div class="card gradebook-card">
        <div class="gradebook-table teacher-gradebook">
          <div class="gradebook-head">Student</div>
          <div class="gradebook-head">Assignment</div>
          <div class="gradebook-head">Status</div>
          <div class="gradebook-head">Score</div>
          ${rows.map(renderTeacherGradebookRow).join("")}
        </div>
      </div>
    </section>
  `;
}

function renderStudentGradebook() {
  const rows = studentGradebookRows();
  const graded = rows.filter((row) => row.submission?.status === "Returned");
  const waiting = rows.filter((row) => row.submission?.status === "Submitted");
  const notTurnedIn = rows.filter((row) => !row.submission && assignmentStatusForStudent(row.assignment, currentUserId()) === "Overdue");
  const avg = average(graded.map((row) => row.submission.grade));
  return `
    ${pageHeader("Gradebook", "All your classwork and scores in one place.")}
    <div class="grid stats-grid">
      ${statCard(icon.chart(), avg < 60 ? "red" : "green", `${avg}%`, "Average Score")}
      ${statCard(icon.check(), "green", graded.length, "Completed")}
      ${statCard(icon.clock(), waiting.length ? "yellow" : "gray", waiting.length, "Waiting on Teacher")}
      ${statCard(icon.alert(), notTurnedIn.length ? "red" : "gray", notTurnedIn.length, "Not Turned In")}
    </div>
    <section class="section">
      <h2>Scores by Class</h2>
      <div class="card list-card">${enrolledClasses().map((klass) => renderClassPerformance(klass)).join("")}</div>
    </section>
    <section class="section">
      <div class="section-heading"><h2>All Classwork</h2><span class="muted">${rows.length} items</span></div>
      <div class="card gradebook-card">
        <div class="gradebook-table student-gradebook">
          <div class="gradebook-head">Classwork</div>
          <div class="gradebook-head">Status</div>
          <div class="gradebook-head">Score</div>
          ${rows.map(renderStudentGradebookRow).join("")}
        </div>
      </div>
    </section>
  `;
}

function teacherGradebookRows() {
  return state.data.classes.flatMap((klass) => {
    const students = klass.students.length ? klass.students : ["s1"];
    return assignmentsForClass(klass.id).flatMap((assignment) => students.map((studentId) => ({
      klass,
      assignment,
      studentId,
      submission: getSubmission(assignment.id, studentId)
    })));
  }).sort((a, b) => new Date(b.assignment.dueDate) - new Date(a.assignment.dueDate));
}

function studentGradebookRows() {
  return enrolledClasses().flatMap((klass) => assignmentsForClass(klass.id).map((assignment) => ({
    klass,
    assignment,
    studentId: currentUserId(),
    submission: getSubmission(assignment.id, currentUserId())
  }))).sort((a, b) => new Date(b.assignment.dueDate) - new Date(a.assignment.dueDate));
}

function renderTeacherGradebookRow(row) {
  const status = row.submission?.status || assignmentStatusForStudent(row.assignment, row.studentId);
  const score = row.submission?.status === "Returned" ? gradePill(row.submission.grade, row.assignment.points) : statusPill(status, "teacher");
  const action = row.submission?.status === "Submitted" ? "Grade" : "Open";
  return `
    <div class="gradebook-cell strong clickable" data-action="open-assignment" data-assignment-id="${row.assignment.id}" data-from="gradebook">${studentName(row.studentId)}</div>
    <div class="gradebook-cell clickable" data-action="open-assignment" data-assignment-id="${row.assignment.id}" data-from="gradebook"><strong>${escapeHtml(row.assignment.title)}</strong><span>${escapeHtml(row.klass.name)} · Due ${dateLabel(row.assignment.dueDate)}</span></div>
    <div class="gradebook-cell">${statusPill(status, "teacher")}</div>
    <div class="gradebook-cell gradebook-score"><span>${score}</span><button class="linkish" data-action="open-assignment" data-assignment-id="${row.assignment.id}" data-from="gradebook">${action} ${icon.arrow()}</button></div>
  `;
}

function renderStudentGradebookRow(row) {
  const status = row.submission?.status || assignmentStatusForStudent(row.assignment, currentUserId());
  return `
    <div class="gradebook-cell clickable" data-action="open-assignment" data-assignment-id="${row.assignment.id}" data-from="gradebook"><strong>${escapeHtml(row.assignment.title)}</strong><span>${escapeHtml(row.klass.name)} · Due ${dateLabel(row.assignment.dueDate)}</span></div>
    <div class="gradebook-cell">${statusPill(status, "student")}</div>
    <div class="gradebook-cell gradebook-score">${row.submission?.status === "Returned" ? gradePill(row.submission.grade, row.assignment.points) : `<span class="muted">No score yet</span>`}</div>
  `;
}

function renderCalendar() {
  const items = calendarItems();
  const dueToday = items.filter((item) => dateLabel(item.assignment.dueDate) === "Today");
  const upcoming = items.filter((item) => new Date(item.assignment.dueDate) >= new Date("2026-05-28T00:00:00"));
  const action = currentRole() === "teacher" ? `<button class="button primary" data-action="open-modal" data-modal="assignment">${icon.plus()} Create Assignment</button>` : "";
  return `
    ${pageHeader("Calendar", currentRole() === "teacher" ? "See what is coming up across your classes." : "Know what is due and what is already done.", action)}
    <div class="grid stats-grid">
      ${statCard(icon.calendar(), dueToday.length ? "yellow" : "gray", dueToday.length, "Due Today")}
      ${statCard(icon.clock(), "blue", upcoming.length, "Upcoming")}
      ${statCard(icon.check(), "green", items.filter((item) => item.status === "Returned").length, "Completed")}
      ${statCard(icon.alert(), "gray", items.filter((item) => item.status === "Overdue").length, "Late")}
    </div>
    <section class="section">
      <div class="calendar-layout">
        <div class="card mini-calendar">
          <div class="calendar-month">May 2026</div>
          <div class="calendar-weekdays"><span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span></div>
          <div class="calendar-days">
            ${[24,25,26,27,28,29,30].map((day) => renderMiniCalendarDay(day, items)).join("")}
          </div>
        </div>
        <div>
          <div class="section-heading"><h2>Class Schedule</h2><span class="muted">${items.length} items</span></div>
          <div class="card list-card">
            ${items.length ? items.map(renderCalendarItem).join("") : `<div class="empty" style="border:0;"><div>${icon.calendar()}<p><strong>Nothing on the calendar</strong></p><p>Due dates will appear here.</p></div></div>`}
          </div>
        </div>
      </div>
    </section>
  `;
}

function calendarItems() {
  const assignments = currentRole() === "teacher"
    ? state.data.assignments
    : enrolledClasses().flatMap((klass) => assignmentsForClass(klass.id));
  return assignments.map((assignment) => {
    const klass = getClass(assignment.classId);
    const submission = getSubmission(assignment.id, currentRole() === "student" ? currentUserId() : "s1");
    return {
      assignment,
      klass,
      submission,
      status: submission?.status || assignmentStatusForStudent(assignment, currentRole() === "student" ? currentUserId() : "s1")
    };
  }).sort((a, b) => new Date(a.assignment.dueDate) - new Date(b.assignment.dueDate));
}

function renderMiniCalendarDay(day, items) {
  const hasWork = items.some((item) => new Date(item.assignment.dueDate).getDate() === day);
  const isToday = day === 28;
  return `<div class="calendar-day ${isToday ? "today" : ""} ${hasWork ? "has-work" : ""}">${day}</div>`;
}

function renderCalendarItem(item) {
  return `
    <div class="row clickable calendar-row" data-action="open-assignment" data-assignment-id="${item.assignment.id}" data-from="calendar">
      <div class="calendar-date-badge"><span>${new Date(item.assignment.dueDate).toLocaleDateString(undefined, { month: "short" })}</span><strong>${new Date(item.assignment.dueDate).getDate()}</strong></div>
      <div>
        <div class="row-title">${escapeHtml(item.assignment.title)}</div>
        <div class="row-sub">${escapeHtml(item.klass.name)} · ${new Date(item.assignment.dueDate).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}</div>
      </div>
      ${statusPill(item.status)}
    </div>
  `;
}

function renderAnnouncements() {
  const announcements = announcementsForCurrentRole();
  const action = currentRole() === "teacher" ? `<button class="button primary" data-action="open-modal" data-modal="announcement">${icon.plus()} New Announcement</button>` : "";
  return `
    ${pageHeader("Announcements", currentRole() === "teacher" ? "Post clear updates for a class." : "Updates from your teachers.", action)}
    <div class="announcement-feed">
      ${announcements.length ? announcements.map(renderAnnouncementCard).join("") : `<div class="empty"><div>${icon.megaphone()}<p><strong>No announcements yet</strong></p><p>${currentRole() === "teacher" ? "Post a simple update when students need to know something." : "Class updates will appear here."}</p></div></div>`}
    </div>
  `;
}

function announcementsForCurrentRole() {
  const allowedClassIds = currentRole() === "teacher"
    ? state.data.classes.filter((klass) => klass.teacherId === currentUserId()).map((klass) => klass.id)
    : enrolledClasses().map((klass) => klass.id);
  return state.data.announcements
    .filter((item) => allowedClassIds.includes(item.classId))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function renderAnnouncementCard(announcement) {
  const klass = getClass(announcement.classId);
  return `
    <article class="card announcement-card">
      <div class="announcement-icon">${icon.megaphone()}</div>
      <div>
        <div class="new-label">Announcement</div>
        <h2>${escapeHtml(announcement.title)}</h2>
        <p>${escapeHtml(announcement.body)}</p>
        <div class="announcement-meta">${escapeHtml(klass?.name || "Class")} · ${teacherName(announcement.teacherId)} · ${dateLabel(announcement.createdAt, true)}</div>
      </div>
    </article>
  `;
}

function renderClassPerformance(klass) {
  const classGrades = assignmentsForClass(klass.id).map((assignment) => getSubmission(assignment.id)?.grade).filter(Number.isFinite);
  const avg = average(classGrades);
  return `
    <div style="padding:14px 0;">
      <div class="row-title">${escapeHtml(klass.name)}</div>
      <div style="display:grid;grid-template-columns:1fr auto;gap:18px;align-items:center;">
        <div class="progress-bar"><div class="progress-fill ${gradeClass(avg)}" style="width:${avg}%;"></div></div>
        <strong class="muted">${avg}%</strong>
      </div>
    </div>
  `;
}

function renderAssignmentPerformance(assignment) {
  const submission = getSubmission(assignment.id);
  const klass = getClass(assignment.classId);
  const grade = submission?.grade;
  return `
    <div class="row clickable" data-action="open-assignment" data-assignment-id="${assignment.id}" data-from="analytics">
      <div><div class="row-title">${escapeHtml(assignment.title)} ${grade !== undefined && grade < 76 ? `<span class="status yellow" style="margin-left:8px;">Needs support</span>` : ""}</div><div class="row-sub">${escapeHtml(klass.name)}</div></div>
      <div></div>
      ${gradePill(grade, assignment.points)}
    </div>
  `;
}

function renderGradeDistribution() {
  const grades = returnedSubmissions().map((item) => item.grade);
  const buckets = [
    ["90-100", grades.filter((g) => g >= 90).length, "green"],
    ["80-89", grades.filter((g) => g >= 80 && g < 90).length, "green"],
    ["70-79", grades.filter((g) => g >= 70 && g < 80).length, "yellow"],
    ["60-69", grades.filter((g) => g >= 60 && g < 70).length, "yellow"],
    ["Below 60", grades.filter((g) => g < 60).length, "red"]
  ];
  const max = Math.max(...buckets.map((item) => item[1]), 1);
  return `
    <h2>Score Groups</h2>
    <div class="card list-card">
      ${buckets.map(([label, count, color]) => `
        <div class="bar-row"><div class="bar-label">${label}</div><div class="progress-bar"><div class="progress-fill ${color}" style="width:${(count / max) * 100}%;"></div></div><strong>${count}</strong></div>
      `).join("")}
      <p class="muted" style="font-weight:800;">Based on ${grades.length} scores</p>
    </div>
  `;
}

function renderAiSupport() {
  return `
    <h2>AI Support Checks</h2>
    <div class="card list-card">
      <div class="row"><div class="row-title">Work reviewed by AI</div><div></div><strong>7</strong></div>
      <div class="row"><div class="row-title muted">Possible AI writing flags</div><div></div><strong style="color:var(--green);">0</strong></div>
      <div class="row"><div class="row-title muted">Work with flags</div><div></div><strong class="muted">0</strong></div>
      <div style="border-top:1px solid var(--line);padding-top:18px;margin-top:10px;"><p class="muted" style="font-weight:800;line-height:1.45;">AI checks are only a teacher helper. They do not decide grades.</p></div>
    </div>
  `;
}

function renderProgress() {
  if (currentRole() !== "student") return `<div class="empty">This page is for students only.</div>`;
  const submissions = returnedSubmissions();
  const avg = average(submissions.map((item) => item.grade));
  return `
    ${pageHeader("My Scores", "See your scores, teacher notes, and next steps.")}
    <div class="grid stats-grid">
      ${statCard(icon.chart(), "gray", `${avg}%`, "Average Score", "Based on completed work")}
      ${statCard(icon.check(), "blue", submissions.length, "Completed")}
      ${statCard(icon.alert(), "gray", "0", "Not Turned In")}
      ${statCard(icon.clock(), "gray", "0", "New Assignments")}
    </div>
    <section class="section">
      <h2>Next Steps</h2>
      <div class="card list-card">${submissions.slice(0, 3).map((submission) => {
        const assignment = getAssignment(submission.assignmentId);
        const klass = getClass(assignment.classId);
        return `<div class="row clickable" data-action="open-assignment" data-assignment-id="${assignment.id}" data-from="progress"><span class="dot" style="background:#34d399;"></span><div><div class="row-title">${assignment.title}</div><div class="row-sub">${klass.name}</div></div><span class="status green">Read notes</span></div>`;
      }).join("")}</div>
    </section>
    <section class="section">
      <h2>Scores by Class</h2>
      <div class="card list-card">${state.data.classes.map((klass) => renderClassPerformance(klass)).join("")}</div>
    </section>
    <section class="section">
      <h2>Score Trend</h2>
      <div class="card timeline">${renderTrendSvg()}</div>
      <p class="muted" style="font-weight:800;margin-top:10px;">Based on completed work</p>
    </section>
    <section class="section">
      <h2>Teacher Notes</h2>
      <div class="card list-card">${submissions.map((submission) => {
        const assignment = getAssignment(submission.assignmentId);
        const klass = getClass(assignment.classId);
        return `<div class="row clickable" data-action="open-assignment" data-assignment-id="${assignment.id}" data-from="progress"><div><div class="row-title">${assignment.title}</div><div class="row-sub">${klass.name}</div><div class="row-note">"${escapeHtml(submission.feedback).slice(0, 74)}${submission.feedback.length > 74 ? "..." : ""}"</div></div><div></div><div style="text-align:right;">${gradePill(submission.grade, assignment.points)}<div class="row-sub" style="margin-top:8px;">${dateLabel(submission.returnedAt)}</div></div></div>`;
      }).join("")}</div>
    </section>
  `;
}

function renderTrendSvg() {
  const grades = returnedSubmissions().slice().reverse().map((submission) => ({ grade: submission.grade, label: dateLabel(submission.returnedAt) }));
  if (grades.length < 2) return `<div class="empty">Your score trend will appear after more work is checked.</div>`;
  const w = 720;
  const h = 220;
  const padX = 48;
  const padTop = 30;
  const padBottom = 44;
  const points = grades.map((item, index) => {
    const x = padX + (index * (w - padX * 2)) / (grades.length - 1);
    const y = h - padBottom - (item.grade / 100) * (h - padTop - padBottom);
    return { x, y, ...item };
  });
  const path = smoothPath(points);
  const area = `${path} L ${points.at(-1).x} ${h - padBottom} L ${points[0].x} ${h - padBottom} Z`;
  return `
    <svg class="chart" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">
      <defs>
        <linearGradient id="trend-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stop-color="#2563eb" stop-opacity="0.16" />
          <stop offset="100%" stop-color="#0d9488" stop-opacity="0.02" />
        </linearGradient>
      </defs>
      <line x1="${padX}" x2="${w - padX}" y1="${h - padBottom - 0.75 * (h - padTop - padBottom)}" y2="${h - padBottom - 0.75 * (h - padTop - padBottom)}" stroke="#bfdbfe" stroke-dasharray="7 7" />
      <line x1="${padX}" x2="${w - padX}" y1="${h - padBottom}" y2="${h - padBottom}" stroke="#e2e8f0" />
      <path d="${area}" fill="url(#trend-fill)" />
      <path d="${path}" fill="none" stroke="#2563eb" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
      ${points.map((p) => `<circle cx="${p.x}" cy="${p.y}" r="7" fill="#2563eb" stroke="#fff" stroke-width="4" />`).join("")}
      ${points.map((p) => `<text x="${p.x}" y="${Math.max(18, p.y - 14)}" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="900">${p.grade}</text>`).join("")}
      ${points.map((p, i) => i % 2 === 0 || i === points.length - 1 ? `<text x="${p.x}" y="${h - 10}" text-anchor="middle" fill="#64748b" font-size="14" font-weight="800">${escapeHtml(p.label)}</text>` : "").join("")}
    </svg>
  `;
}

function smoothPath(points) {
  if (!points.length) return "";
  return points.reduce((path, point, index) => {
    if (index === 0) return `M ${point.x} ${point.y}`;
    const prev = points[index - 1];
    const midX = (prev.x + point.x) / 2;
    return `${path} C ${midX} ${prev.y}, ${midX} ${point.y}, ${point.x} ${point.y}`;
  }, "");
}

function average(values) {
  const clean = values.filter(Number.isFinite);
  if (!clean.length) return 0;
  return Math.round(clean.reduce((sum, item) => sum + item, 0) / clean.length);
}

function renderMessages() {
  const conversations = conversationsForCurrentRole();
  const selected = state.selectedConversationId ? conversations.find((item) => item.id === state.selectedConversationId) : null;
  if (state.selectedConversationId && !selected) state.selectedConversationId = null;
  return `
    ${pageHeader("Inbox", currentRole() === "teacher" ? "Private conversations with your students." : "Private conversations with your teachers.", `<button class="button primary" data-action="open-modal" data-modal="message">${icon.plus()} New Message</button>`)}
    <div class="card message-layout ${selected ? "thread-mode" : ""}">
      <div class="conversation-list">
        ${conversations.length ? conversations.map(renderConversationRow).join("") : `<div class="empty"><div>${icon.chat()}<p><strong>No inbox messages yet</strong></p><p>${currentRole() === "teacher" ? "Student questions will appear here." : "Message a teacher when you need help."}</p></div></div>`}
      </div>
      <div class="conversation-thread">
        ${selected ? renderThread(selected) : `<div class="empty" style="height:100%;border:0;"><div>${icon.chat()}<p><strong>Pick a message</strong></p><p>Or start a new one with the button above.</p></div></div>`}
      </div>
    </div>
  `;
}

function conversationsForCurrentRole() {
  return state.data.conversations
    .filter((conv) => currentRole() === "teacher" ? conv.teacherId === currentUserId() : conv.studentId === currentUserId())
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
}

function renderConversationRow(conv) {
  const klass = getClass(conv.classId);
  const otherName = currentRole() === "teacher" ? studentName(conv.studentId) : teacherName(conv.teacherId);
  const last = messagesForConversation(conv.id).at(-1);
  const unread = last && !last.readBy.includes(currentUserId()) && last.senderId !== currentUserId();
  return `
    <div class="row clickable" data-action="select-conversation" data-conversation-id="${conv.id}" style="${state.selectedConversationId === conv.id ? "background:#f8fbff;" : ""}">
      <div class="avatar">${initials(otherName)}</div>
      <div><div class="row-title">${escapeHtml(otherName)}</div><div class="row-sub">${escapeHtml(klass.name)}</div><div class="muted" style="font-weight:750;margin-top:6px;">${last?.senderId === currentUserId() ? "You: " : ""}${escapeHtml(last?.body || "")}</div></div>
      ${unread ? `<span class="unread-dot"></span>` : `<span class="muted">${last ? timeLabel(last.createdAt) : ""}</span>`}
    </div>
  `;
}

function renderThread(conv) {
  const klass = getClass(conv.classId);
  const otherName = currentRole() === "teacher" ? studentName(conv.studentId) : teacherName(conv.teacherId);
  const messages = messagesForConversation(conv.id);
  return `
    <div class="thread-header">
      <button class="icon-button mobile-back" data-action="clear-conversation">${icon.back()}</button>
      <div class="avatar">${initials(otherName)}</div>
      <div><div class="row-title">${escapeHtml(otherName)}</div><div class="row-sub">${escapeHtml(klass.name)}</div></div>
    </div>
    <div class="message-body">
      <div style="align-self:center;" class="pill">May 28, 2026</div>
      ${messages.map((message) => {
        const outgoing = message.senderId === currentUserId();
        return `
          <div class="bubble-wrap ${outgoing ? "outgoing" : "incoming"}">
            <div class="bubble">${escapeHtml(message.body)}</div>
            <div class="bubble-time">${timeLabel(message.createdAt)}</div>
          </div>
        `;
      }).join("")}
    </div>
    <div class="composer">
      <textarea id="message-input" placeholder="Write a message..."></textarea>
      <button class="send-button" data-action="send-message" data-conversation-id="${conv.id}" aria-label="Send message">${icon.send()}</button>
    </div>
  `;
}

function messagesForConversation(conversationId) {
  return state.data.messages.filter((item) => item.conversationId === conversationId).sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
}

function renderNotifications() {
  const notifications = visibleNotificationsForCurrentUser();
  return `
    <div class="notification-panel">
      <div class="notification-head"><h3 style="margin:0;">Notifications</h3><button class="linkish" data-action="mark-read">Mark all read</button></div>
      ${notifications.length ? notifications.map((note) => `
        <div class="notification-item" data-action="open-notification" data-notification-id="${note.id}">
          <div class="avatar">${note.type === "message" ? icon.chat() : note.type === "grade" ? icon.trophy() : note.type === "announcement" ? icon.megaphone() : icon.file()}</div>
          <div><div class="row-title">${escapeHtml(note.title)}</div><div class="row-sub">${escapeHtml(note.body)}</div><div class="muted" style="font-weight:750;margin-top:8px;">${dateLabel(note.createdAt, true)}</div></div>
          ${note.read ? "" : `<span class="unread-dot"></span>`}
        </div>
      `).join("") : `<div class="empty" style="border:0;"><div>${icon.bell()}<p><strong>No notifications</strong></p><p>You are all caught up.</p></div></div>`}
    </div>
  `;
}

function visibleNotificationsForCurrentUser() {
  return state.data.notifications
    .filter((item) => item.userId === currentUserId() && CORE_NOTIFICATION_TYPES.has(item.type))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function unreadCount() {
  return visibleNotificationsForCurrentUser().filter((item) => !item.read).length;
}

function renderModal() {
  const modal = state.modal;
  const title = { class: "Create Class", assignment: "Create Assignment", announcement: "New Announcement", join: "Join Class", message: "New Message", review: "Check Student Work" }[modal.type] || "";
  return `
    <div class="modal-layer" data-action="close-modal-bg">
      <div class="modal ${modal.type === "review" ? "wide-modal" : ""}">
        <div class="detail-head" style="margin-bottom:20px;"><h2>${title}</h2><button class="icon-button" data-action="close-modal">${icon.x()}</button></div>
        ${renderModalBody(modal)}
      </div>
    </div>
  `;
}

function renderModalBody(modal) {
  if (modal.type === "class") {
    return `
      <form class="form-grid" data-action="create-class">
        <label>Class name<input name="name" placeholder="English literature" required /></label>
        <label>Subject<input name="subject" placeholder="English" required /></label>
        <label>Grade<input name="grade" placeholder="11" required /></label>
        <button class="button primary">Create Class</button>
      </form>
    `;
  }
  if (modal.type === "assignment") {
    const selectedClassId = modal.classId || state.params.classId || state.data.classes[0]?.id || "";
    const classField = state.data.classes.length
      ? `<label>Class<select name="classId" required>${state.data.classes.map((klass) => `<option value="${klass.id}" ${klass.id === selectedClassId ? "selected" : ""}>${escapeHtml(klass.name)}</option>`).join("")}</select></label>`
      : `<div class="empty" style="border:0;padding:12px;"><p><strong>Create a class first</strong></p><p>You need a class before posting an assignment.</p></div>`;
    const typeOptions = ASSIGNMENT_TYPES.map((type) => `<option value="${type}" ${type === "Homework" ? "selected" : ""}>${type}</option>`).join("");
    const defaultCriteria = defaultRubricCriteria();
    return `
      <form class="form-grid assignment-form" data-action="create-assignment">
        <div class="form-row">
          ${classField}
          <label>Type<select name="category" required>${typeOptions}</select></label>
        </div>
        <label>Title<input name="title" placeholder="e.g. Essay on Climate Change" required /></label>
        <label>Directions<textarea class="short-textarea" name="instructions" placeholder="Tell students what to do..." required></textarea></label>
        <div class="form-row">
          <label>Due date<input name="dueDate" type="datetime-local" required /></label>
          <label>Points<input name="points" type="number" value="100" min="1" required /></label>
        </div>
        <section class="rubric-builder">
          <div class="rubric-builder-head">
            <div>
              <h3>Rubric criteria</h3>
              <p>Break the grade into clear parts for students and teachers.</p>
            </div>
            <span class="rubric-total-warning ok" data-rubric-warning>Rubric total: 100 / 100 pts</span>
          </div>
          <div class="rubric-criteria-list" data-rubric-list>
            ${defaultCriteria.map((criterion, index) => renderRubricCriterionRow(index + 1, criterion)).join("")}
          </div>
          <button class="button soft" type="button" data-action="add-rubric-criterion">${icon.plus()} Add criterion</button>
        </section>
        <details class="more-options">
          <summary>More options</summary>
          <div class="form-grid">
            <label>Turn-in format<select name="type"><option>Text only</option><option>File only</option><option selected>Text or File</option></select></label>
          </div>
        </details>
        <button class="button primary" ${state.data.classes.length ? "" : "disabled"}>Create Assignment</button>
      </form>
    `;
  }
  if (modal.type === "announcement") {
    const selectedClassId = modal.classId || state.params.classId || state.data.classes[0]?.id || "";
    return `
      <form class="form-grid" data-action="create-announcement">
        <label>Class<select name="classId" required>${state.data.classes.map((klass) => `<option value="${klass.id}" ${klass.id === selectedClassId ? "selected" : ""}>${escapeHtml(klass.name)}</option>`).join("")}</select></label>
        <label>Title<input name="title" placeholder="Reminder for tomorrow" required /></label>
        <label>Message<textarea name="body" placeholder="Write a short class update..." required></textarea></label>
        <button class="button primary">Post Announcement</button>
      </form>
    `;
  }
  if (modal.type === "join") {
    return `
      <form class="form-grid" data-action="join-class">
        <label>Class code<input name="code" placeholder="Enter class code" required /></label>
        <button class="button primary">Join Class</button>
      </form>
    `;
  }
  if (modal.type === "message") {
    const classes = currentRole() === "teacher" ? state.data.classes : state.data.classes.filter((klass) => klass.students.includes(currentUserId()));
    return `
      <form class="form-grid" data-action="start-message">
        <label>Class<select name="classId" required>${classes.map((klass) => `<option value="${klass.id}">${escapeHtml(klass.name)}</option>`).join("")}</select></label>
        ${currentRole() === "teacher" ? `<label>Student<select name="personId"><option value="s1">${studentName("s1")}</option></select></label>` : `<label>Teacher<select name="personId"><option value="t1">${teacherName("t1")}</option></select></label>`}
        <label>Message<textarea name="body" placeholder="Write a message..." required></textarea></label>
        <button class="button primary">Send Message</button>
      </form>
    `;
  }
  if (modal.type === "review") {
    const assignment = getAssignment(modal.assignmentId);
    const submission = getSubmission(assignment.id);
    return `
      <form class="review-workspace" data-action="return-grade" data-assignment-id="${assignment.id}">
        <section class="student-work-panel">
          <div class="review-kicker">Student work</div>
          <div class="student-work-head">
            <div class="avatar">${initials(studentName(submission.studentId))}</div>
            <div>
              <h3>${studentName(submission.studentId)}</h3>
              <p class="muted">${escapeHtml(assignment.title)} · Turned in ${dateLabel(submission.submittedAt, true)}</p>
            </div>
          </div>
          <div class="student-paper">${escapeHtml(submission.text || "File turned in")}</div>
        </section>
        <aside class="grading-panel">
          ${renderAiReviewCard(assignment, submission)}
          ${renderStructuredRubric(assignment, "compact")}
          <div class="score-row">
            <label>Score<input name="grade" type="number" value="${submission.grade ?? ""}" min="0" max="${assignment.points}" required /></label>
            <div class="score-max">/ ${assignment.points}</div>
          </div>
          <label>Teacher notes<textarea name="feedback" placeholder="Write short, clear notes for the student..." required>${escapeHtml(submission.feedback || aiSuggestedFeedback(submission))}</textarea></label>
          <button class="button primary">Submit Grade</button>
        </aside>
      </form>
    `;
  }
  return "";
}

function renderAiReviewCard(assignment, submission) {
  const text = submission.text || "";
  const analysis = analyzeAiWritingSignals(text, assignment, submission);
  return `
    <div class="ai-review-card ai-${analysis.concernClass}">
      <div class="ai-review-head">
        <div>
          <div class="review-kicker">AI support</div>
          <h3>AI-writing review</h3>
        </div>
        <span class="status ${analysis.concernClass}">${analysis.concern}</span>
      </div>
      <p>${analysis.summary}</p>
      <div class="ai-score-row">
        <div>
          <strong>${analysis.score}/100</strong>
          <span>AI-writing signal score</span>
        </div>
        <div class="ai-meter" aria-label="AI-writing signal score">
          <div class="ai-meter-fill ${analysis.concernClass}" style="width:${analysis.score}%;"></div>
        </div>
      </div>
      <div class="ai-check-list">
        ${analysis.signals.map((signal) => `<div><span></span> ${escapeHtml(signal)}</div>`).join("")}
        <div><span></span> No grade was chosen by AI</div>
      </div>
      ${renderSubmissionActivity(analysis.activity)}
      <div class="ai-followups">
        <strong>Fast teacher check</strong>
        ${analysis.followUps.map((item) => `<div>${escapeHtml(item)}</div>`).join("")}
      </div>
      <div class="ai-note">${analysis.note}</div>
    </div>
  `;
}

function renderSubmissionActivity(activity) {
  if (!activity) {
    return `
      <div class="submission-activity">
        <strong>Submission activity</strong>
        <div><span>Paste tracking</span><b>Not tracked yet</b></div>
        <p>New work turned in after this update will record paste and writing activity.</p>
      </div>
    `;
  }

  return `
    <div class="submission-activity">
      <strong>Submission activity</strong>
      <div><span>Paste seen</span><b>${activity.pasted ? "Yes" : "No"}</b></div>
      <div><span>Pasted text</span><b>${activity.pastedCharacters} chars</b></div>
      <div><span>Writing time</span><b>${activity.timeLabel}</b></div>
      <p>${activity.note}</p>
    </div>
  `;
}

function analyzeAiWritingSignals(text, assignment, submission = {}) {
  const clean = text.trim();
  const integrity = submission?.integrity || null;
  const activity = integrity ? {
    pasted: Boolean(integrity.pasted),
    pastedCharacters: integrity.pastedCharacters || 0,
    pasteEvents: integrity.pasteEvents || 0,
    inputEvents: integrity.inputEvents || 0,
    timeSpentSeconds: integrity.timeSpentSeconds || 0,
    timeLabel: formatDuration(integrity.timeSpentSeconds || 0),
    note: integrity.pasted
      ? "Paste activity is not proof by itself, but it is useful context for teacher review."
      : "No paste was detected while the student worked in this box."
  } : null;

  if (!clean) {
    return {
      concern: "Needs teacher look",
      concernClass: "yellow",
      score: 35,
      summary: "There is no written text here for AI support to review.",
      signals: ["Check the uploaded file or image yourself"],
      followUps: ["Open the file and compare it with the assignment directions."],
      note: "AI support is for teacher review only. It does not decide the score.",
      activity
    };
  }

  const lower = clean.toLowerCase();
  const words = clean.match(/[a-zA-Z']+/g) || [];
  const uniqueWords = new Set(words.map((word) => word.toLowerCase()));
  const sentences = clean.match(/[^.!?]+[.!?]+/g) || [];
  const paragraphs = clean.split(/\n\s*\n/).filter((part) => part.trim().length);
  const signals = [];
  let score = 0;
  const addSignal = (points, label) => {
    if (signals.includes(label)) return;
    score += points;
    signals.push(label);
  };

  if (integrity?.pasted) {
    const pasteRatio = clean.length ? (integrity.pastedCharacters || 0) / clean.length : 0;
    if (pasteRatio >= 0.75 && (integrity.pastedCharacters || 0) >= 120) {
      addSignal(48, "Large paste detected while submitting");
    } else if (pasteRatio >= 0.4 && (integrity.pastedCharacters || 0) >= 80) {
      addSignal(34, "A major part of the answer was pasted");
    } else {
      addSignal(18, "Paste activity detected during submission");
    }
  }

  if (integrity?.timeSpentSeconds && clean.length >= 500 && integrity.timeSpentSeconds < 90) {
    addSignal(24, "Long answer was turned in very quickly");
  }

  if (/^#{1,3}\s+/m.test(clean) || /```/.test(clean) || /^\s*[-*]\s+/m.test(clean)) {
    addSignal(26, "Looks pasted from a formatted AI response");
  }

  if (/\b(certainly|here is|here's|here are|as an ai|i hope this helps)\b/i.test(clean)) {
    addSignal(30, "Contains wording often copied directly from AI chat");
  }

  const numberedLines = (clean.match(/^\s*\d+[\).\s]/gm) || []).length;
  if (numberedLines >= 4) {
    addSignal(24, "Answer is formatted as a clean numbered list");
  } else if (numberedLines >= 2) {
    addSignal(16, "Answer uses a polished list structure");
  }

  const equationLines = clean.split(/\n/).filter((line) => /[=×^²³⁴⁵⁶⁷⁸⁹⁰⁻]|\bmc²\b|\bhf\b/i.test(line)).length;
  if (equationLines >= 5) {
    addSignal(22, "Formula-heavy answer appears pasted or generated");
  } else if (equationLines >= 3) {
    addSignal(14, "Several formula lines appear in a clean template");
  }

  const repeatedSetupLines = (clean.match(/\bif\s+[a-z]\s*=/gi) || []).length;
  if (repeatedSetupLines >= 2) {
    addSignal(16, "Uses repeated template-style math setup");
  }

  if (/\bhere are (four|three|some|the)\b/i.test(clean) && numberedLines >= 2) {
    addSignal(20, "Opening sounds like a generated list answer");
  }

  if (/\bfamous equations\b|\bexamples of solving\b|\bmade many important discoveries\b/i.test(clean)) {
    addSignal(16, "Uses broad polished wording before answering");
  }

  const aiStylePhrases = [
    "in conclusion",
    "overall",
    "furthermore",
    "additionally",
    "moreover",
    "it is important to note",
    "plays an important role",
    "played an important role",
    "very different from",
    "since then",
    "modern society",
    "throughout history",
    "students usually",
    "most schools",
    "there were no",
    "instead",
    "accessible",
    "comfortable",
    "regularly",
    "here are four",
    "famous equations",
    "examples of solving",
    "made many important discoveries"
  ];
  const phraseHits = aiStylePhrases.filter((phrase) => lower.includes(phrase)).length;
  if (phraseHits >= 5) {
    addSignal(30, "Uses many polished, generic essay phrases");
  } else if (phraseHits >= 3) {
    addSignal(20, "Uses several polished, generic phrases");
  } else if (phraseHits >= 1) {
    addSignal(8, "Some wording sounds generic");
  }

  const transitionWords = [
    "also",
    "instead",
    "however",
    "therefore",
    "because",
    "although",
    "while",
    "even though",
    "for example",
    "next time"
  ];
  const transitionHits = transitionWords.filter((word) => lower.includes(word)).length;
  if (words.length >= 120 && transitionHits >= 5) {
    addSignal(10, "Transitions are unusually smooth and balanced");
  }

  const safeSummaryPhrases = [
    "very different from",
    "played an important role",
    "education has changed",
    "basic skills",
    "simple, they",
    "making learning"
  ];
  const summaryHits = safeSummaryPhrases.filter((phrase) => lower.includes(phrase)).length;
  if (summaryHits >= 3) {
    addSignal(18, "Reads like a broad summary instead of a student explanation");
  }

  if (words.length >= 110 && paragraphs.length >= 3) {
    const paragraphLengths = paragraphs.map((part) => (part.match(/[a-zA-Z']+/g) || []).length);
    const paragraphSpread = Math.max(...paragraphLengths) - Math.min(...paragraphLengths);
    if (paragraphSpread <= 45) {
      addSignal(16, "Paragraphs are neatly balanced and highly organized");
    } else {
      addSignal(9, "Essay has polished paragraph structure");
    }
  }

  if (sentences.length >= 6) {
    const sentenceLengths = sentences.map((sentence) => (sentence.match(/[a-zA-Z']+/g) || []).length);
    const average = sentenceLengths.reduce((sum, count) => sum + count, 0) / sentenceLengths.length;
    const spread = Math.max(...sentenceLengths) - Math.min(...sentenceLengths);
    if (average >= 12 && spread <= 12) {
      addSignal(12, "Sentence rhythm is unusually even");
    }
  }

  const personalWords = /\b(i|me|my|we|our|i think|i learned|in class|my notes)\b/i.test(clean);
  const evidenceWords = /\b(for example|according to|quote|source|text says|page|paragraph|because)\b/i.test(clean);
  if (!personalWords && !evidenceWords) {
    addSignal(18, "No personal explanation or source evidence appears");
  } else if (!personalWords && words.length >= 90) {
    addSignal(8, "No student voice appears in the writing");
  }

  const assignmentTerms = `${assignment.title} ${assignment.instructions} ${assignment.rubric || ""}`
    .toLowerCase()
    .match(/[a-z]{4,}/g) || [];
  const usefulTerms = [...new Set(assignmentTerms)].filter((word) => !["write", "essay", "about", "what", "with", "your", "from", "then", "class", "guide", "directions"].includes(word));
  const overlap = usefulTerms.filter((word) => lower.includes(word)).length;
  if (usefulTerms.length >= 3 && overlap <= 1 && words.length >= 75) {
    addSignal(10, "Response stays broad instead of matching the exact prompt");
  }

  const typeTokenRatio = words.length ? uniqueWords.size / words.length : 0;
  if (words.length >= 120 && typeTokenRatio > 0.55) {
    addSignal(8, "Vocabulary variety is unusually polished for a short school response");
  }

  if (words.length >= 100 && !/[!?]/.test(clean) && !/\b(kinda|like|really|thing|stuff|a lot|i think)\b/i.test(clean)) {
    addSignal(8, "Writing has few natural student-style markers");
  }

  if (words.length < 45) {
    addSignal(18, "Too little writing to judge AI use confidently");
  }

  if (/(show your work|explain your method|show your steps|explain your thinking)/i.test(`${assignment.instructions} ${assignment.rubric || ""}`) && words.length < 35) {
    addSignal(18, "Assignment asks for thinking, but little reasoning is shown");
  }

  if (/(explain|why|show your thinking|show your work|use evidence|your reasoning)/i.test(`${assignment.instructions} ${assignment.rubric || ""}`) && numberedLines >= 2 && !/\b(i chose|i think|my reason|my answer|because i)\b/i.test(clean)) {
    addSignal(16, "Answer gives clean results but little student reasoning");
  }

  score = Math.min(100, Math.round(score));
  let concern = "Low concern";
  let concernClass = "green";
  let summary = "AI support found no strong writing-pattern concerns, but you still make the final decision.";
  let note = "You can still ask one quick follow-up question if something feels off.";
  let followUps = [
    "Ask the student to explain one sentence in their own words.",
    "Compare this writing with earlier work from the same student."
  ];

  if (words.length < 45 && score < 45) {
    concern = "Not enough writing";
    concernClass = "yellow";
    summary = "This response is too short for a confident AI-writing review.";
    followUps = [
      "Ask the student to show their steps or explain their answer.",
      "Check whether the assignment required more reasoning."
    ];
    note = "Short answers can be correct, but AI support cannot judge authorship from very little text.";
  } else if (score >= 70) {
    concern = "High AI-writing concern";
    concernClass = "red";
    summary = "Multiple writing patterns strongly suggest this needs teacher review before grading.";
    followUps = [
      "Ask the student to explain two details without looking at the essay.",
      "Ask how they found their examples and what they changed while writing.",
      "Compare this to their usual sentence style and vocabulary."
    ];
    note = "This is not proof of AI use. Treat it as a strong signal and use teacher judgment.";
  } else if (score >= 45) {
    concern = "Possible AI-writing concern";
    concernClass = "red";
    summary = "Several writing patterns deserve a closer teacher look before grading.";
    followUps = [
      "Ask the student to explain one example in their own words.",
      "Ask what part was hardest to write and why."
    ];
    note = "This is not proof. Use it to guide a quick teacher check before deciding.";
  } else if (score >= 25) {
    concern = "Some concern";
    concernClass = "yellow";
    summary = "AI support noticed a few patterns worth checking.";
    followUps = [
      "Ask one short follow-up question about the work.",
      "Compare the response with recent classwork."
    ];
    note = "This is only a signal. Use your judgment and the student's history before deciding what to do.";
  }

  return {
    concern,
    concernClass,
    score,
    summary,
    signals: signals.length ? signals.slice(0, 5) : ["Writing pattern checked", "Detail level reviewed"],
    followUps,
    note,
    activity
  };
}

function formatDuration(seconds) {
  if (!seconds) return "Not tracked";
  if (seconds < 60) return `${seconds}s`;
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return rest ? `${minutes}m ${rest}s` : `${minutes}m`;
}

function aiSuggestedFeedback(submission) {
  const text = submission.text || "";
  if (text.length < 160) return "Good start. Add more detail and explain your thinking in a few more sentences.";
  return "Good effort. Your response has a clear idea. Next time, add stronger evidence and explain your examples more.";
}

function renderSuccessModal() {
  const success = state.success;
  return `
    <div class="success-layer">
      <div class="success-card">
        <div class="success-check" aria-hidden="true">
          <svg viewBox="0 0 80 80">
            <circle cx="40" cy="40" r="34"></circle>
            <path d="M24 41l10 10 23-25"></path>
          </svg>
        </div>
        <h2>${escapeHtml(success.title)}</h2>
        <p>${escapeHtml(success.message)}</p>
        <div class="success-actions">
          <button class="button primary" data-action="success-primary">${escapeHtml(success.primary.label)}</button>
          ${success.secondary ? `<button class="button soft" data-action="success-secondary">${escapeHtml(success.secondary.label)}</button>` : ""}
        </div>
      </div>
    </div>
  `;
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action]");
  const closedPopover = closePopoversFromOutsideClick(event, target);
  if (!target) {
    if (closedPopover) render();
    return;
  }
  const action = target.dataset.action;
  if (action === "nav") navigate(target.dataset.view);
  if (action === "toggle-menu") { state.mobileMenu = !state.mobileMenu; render(); }
  if (action === "toggle-notifications") { state.notificationsOpen = !state.notificationsOpen; render(); }
  if (action === "switch-role") switchRole();
  if (action === "reset-demo") resetDemo();
  if (action === "open-class") openClass(target.dataset.classId);
  if (action === "open-assignment") openAssignment(target.dataset.assignmentId, target.dataset.from);
  if (action === "back") goBack();
  if (action === "open-modal") { state.modal = { type: target.dataset.modal, classId: target.dataset.classId, assignmentId: target.dataset.assignmentId }; render(); }
  if (action === "close-modal" || action === "close-modal-bg") {
    if (event.target === target || action === "close-modal") { state.modal = null; render(); }
  }
  if (action === "submit-work") submitWork(target.dataset.assignmentId);
  if (action === "select-conversation") selectConversation(target.dataset.conversationId);
  if (action === "clear-conversation") { state.selectedConversationId = null; render(); }
  if (action === "send-message") sendMessage(target.dataset.conversationId);
  if (action === "open-message") openMessage(target.dataset.classId, target.dataset.assignmentId);
  if (action === "mark-read") markAllRead();
  if (action === "open-notification") openNotification(target.dataset.notificationId);
  if (action === "prev-new-assignment") cycleNewAssignment(-1);
  if (action === "next-new-assignment") cycleNewAssignment(1);
  if (action === "toggle-teacher-work-list") toggleTeacherWorkList();
  if (action === "add-rubric-criterion") addRubricCriterion(target);
  if (action === "remove-rubric-criterion") removeRubricCriterion(target);
  if (action === "success-primary") runSuccessAction("primary");
  if (action === "success-secondary") runSuccessAction("secondary");
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (!state.mobileMenu && !state.notificationsOpen) return;
  state.mobileMenu = false;
  state.notificationsOpen = false;
  render();
});

document.addEventListener("submit", (event) => {
  const form = event.target.closest("form[data-action]");
  if (!form) return;
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  if (form.dataset.action === "create-class") createClass(data);
  if (form.dataset.action === "create-assignment") createAssignment(data, form);
  if (form.dataset.action === "create-announcement") createAnnouncement(data);
  if (form.dataset.action === "join-class") joinClass(data);
  if (form.dataset.action === "start-message") startMessage(data);
  if (form.dataset.action === "return-grade") returnGrade(form.dataset.assignmentId, data);
});

document.addEventListener("input", (event) => {
  if (event.target.dataset.action === "search") {
    state.search = event.target.value;
  }
  if (event.target.id === "student-work") {
    recordStudentWorkActivity(event.target.dataset.assignmentId, { inputEvent: true, length: event.target.value.length });
  }
  if (event.target.closest("form[data-action='create-assignment']") && ["points", "rubricPoints"].includes(event.target.name)) {
    updateRubricTotalWarning(event.target.closest("form"));
  }
});

document.addEventListener("paste", (event) => {
  if (event.target.id !== "student-work") return;
  const pasted = event.clipboardData?.getData("text") || "";
  recordStudentWorkActivity(event.target.dataset.assignmentId, { pasteEvent: true, pasteChars: pasted.length });
});

document.addEventListener("focusin", (event) => {
  if (event.target.id === "student-work") {
    recordStudentWorkActivity(event.target.dataset.assignmentId);
  }
});

function navigate(view, params = {}) {
  if (["calendar", "announcements", "analytics", "messages"].includes(view)) {
    view = "dashboard";
    params = {};
  }
  state.view = view;
  state.params = params;
  if (view === "messages") {
    state.selectedConversationId = params.conversationId || null;
  }
  state.mobileMenu = false;
  state.notificationsOpen = false;
  if (view !== "assignment") state.back = null;
  render();
}

function closePopoversFromOutsideClick(event, target) {
  const action = target?.dataset.action;
  const clickedSidebar = Boolean(event.target.closest(".sidebar"));
  const clickedNotificationPanel = Boolean(event.target.closest(".notification-panel"));
  const clickedMenuButton = action === "toggle-menu";
  const clickedNotificationButton = action === "toggle-notifications";
  let closed = false;

  if (state.mobileMenu && !clickedSidebar && !clickedMenuButton) {
    state.mobileMenu = false;
    closed = true;
  }

  if (state.notificationsOpen && !clickedNotificationPanel && !clickedNotificationButton) {
    state.notificationsOpen = false;
    closed = true;
  }

  return closed;
}

function cycleNewAssignment(direction) {
  const assignments = studentOpenAssignments();
  if (assignments.length <= 1) return;
  state.newAssignmentIndex = (state.newAssignmentIndex + direction + assignments.length) % assignments.length;
  render();
}

function toggleTeacherWorkList() {
  state.teacherWorkExpanded = !state.teacherWorkExpanded;
  render();
}

function addRubricCriterion(target) {
  const form = target.closest("form");
  const list = form?.querySelector("[data-rubric-list]");
  if (!form || !list) return;
  const index = list.querySelectorAll(".rubric-criterion-row").length + 1;
  list.insertAdjacentHTML("beforeend", renderRubricCriterionRow(index, { name: "", description: "", points: 0 }));
  refreshRubricRowNumbers(form);
  updateRubricTotalWarning(form);
}

function removeRubricCriterion(target) {
  const form = target.closest("form");
  const row = target.closest(".rubric-criterion-row");
  const rows = form?.querySelectorAll(".rubric-criterion-row") || [];
  if (!form || !row || rows.length <= 1) return;
  row.remove();
  refreshRubricRowNumbers(form);
  updateRubricTotalWarning(form);
}

function refreshRubricRowNumbers(form) {
  const rows = Array.from(form.querySelectorAll(".rubric-criterion-row"));
  rows.forEach((row, index) => {
    const label = row.querySelector("[data-rubric-number]");
    const removeButton = row.querySelector("[data-action='remove-rubric-criterion']");
    if (label) label.textContent = `Criterion ${index + 1}`;
    if (removeButton) removeButton.disabled = rows.length <= 1;
  });
}

function updateRubricTotalWarning(form) {
  const warning = form?.querySelector("[data-rubric-warning]");
  if (!form || !warning) return;
  const assignmentPoints = Number(form.elements.points?.value) || 0;
  const rubricPoints = Array.from(form.querySelectorAll("input[name='rubricPoints']"))
    .reduce((sum, input) => sum + (Number(input.value) || 0), 0);
  const matches = assignmentPoints > 0 && rubricPoints === assignmentPoints;
  warning.classList.toggle("ok", matches);
  warning.classList.toggle("warning", !matches);
  warning.textContent = matches
    ? `Rubric total: ${rubricPoints} / ${assignmentPoints} pts`
    : `Rubric total is ${rubricPoints} pts, assignment is ${assignmentPoints} pts`;
}

function switchRole() {
  state.data.currentRole = currentRole() === "teacher" ? "student" : "teacher";
  state.view = "dashboard";
  state.params = {};
  state.selectedConversationId = null;
  state.mobileMenu = false;
  state.teacherWorkExpanded = false;
  saveData();
  toast(`Switched to ${currentRole()} view`);
  render();
}

function resetDemo() {
  localStorage.removeItem(STORAGE_KEY);
  state.data = structuredClone(initialData);
  state.view = "dashboard";
  state.params = {};
  state.selectedConversationId = null;
  toast("Demo reset");
  render();
}

function openClass(classId) {
  state.view = "class";
  state.params = { classId };
  state.mobileMenu = false;
  state.notificationsOpen = false;
  state.back = { view: "classes", label: "Back to Classes" };
  render();
}

function openAssignment(assignmentId, from = "class") {
  const assignment = getAssignment(assignmentId);
  const labels = {
    analytics: "Back to Queue",
    announcements: "Back to Queue",
    calendar: "Back to Queue",
    messages: "Back to Queue",
    progress: "Back to My Scores",
    gradebook: "Back to Gradebook",
    dashboard: currentRole() === "teacher" ? "Back to Queue" : "Back Home",
    class: "Back to Class"
  };
  const backView = from === "class" ? "class" : ["progress", "gradebook"].includes(from) ? from : "dashboard";
  const back = { view: backView, label: labels[from] || "Back", params: from === "class" ? { classId: assignment.classId } : {} };
  state.back = back;
  navigate("assignment", { assignmentId });
}

function goBack() {
  if (state.back) {
    const back = state.back;
    state.back = null;
    navigate(back.view, back.params || {});
    return;
  }
  navigate("dashboard");
}

function submitWork(assignmentId) {
  const text = document.getElementById("student-work")?.value.trim();
  if (!text) return toast("Write something before submitting.");
  const activity = state.draftActivity[assignmentId] || {};
  const startedAt = activity.startedAt ? new Date(activity.startedAt).getTime() : Date.now();
  const timeSpentSeconds = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
  const integrity = {
    pasted: (activity.pasteEvents || 0) > 0,
    pasteEvents: activity.pasteEvents || 0,
    pastedCharacters: activity.pastedCharacters || 0,
    inputEvents: activity.inputEvents || 0,
    typedCharacters: Math.max(0, text.length - (activity.pastedCharacters || 0)),
    timeSpentSeconds
  };
  state.data.submissions.push({ id: `sub-${Date.now()}`, assignmentId, studentId: currentUserId(), status: "Submitted", submittedAt: new Date().toISOString(), text, integrity });
  delete state.draftActivity[assignmentId];
  const assignment = getAssignment(assignmentId);
  state.data.notifications.push({ id: `n-${Date.now()}`, userId: "t1", type: "submission", title: `New work from ${studentName(currentUserId())}`, body: `${getClass(assignment.classId).name} · ${assignment.title}`, target: { view: "assignment", assignmentId, from: "dashboard" }, createdAt: new Date().toISOString(), read: false });
  state.success = {
    title: "Work turned in",
    message: "Your teacher can now check it and send notes.",
    primary: { label: "Back Home", view: "dashboard" },
    secondary: { label: "View Work", view: "assignment", params: { assignmentId } }
  };
  saveData();
  render();
}

function recordStudentWorkActivity(assignmentId, update = {}) {
  if (!assignmentId) return;
  const draft = state.draftActivity[assignmentId] || {
    startedAt: new Date().toISOString(),
    pasteEvents: 0,
    pastedCharacters: 0,
    inputEvents: 0,
    maxLength: 0
  };
  if (update.pasteEvent) {
    draft.pasteEvents += 1;
    draft.pastedCharacters += update.pasteChars || 0;
  }
  if (update.inputEvent) {
    draft.inputEvents += 1;
    draft.maxLength = Math.max(draft.maxLength || 0, update.length || 0);
  }
  state.draftActivity[assignmentId] = draft;
}

function selectConversation(conversationId) {
  state.selectedConversationId = conversationId;
  markConversationRead(conversationId);
  render();
}

function openMessage(classId) {
  const conv = state.data.conversations.find((item) => item.classId === classId && item.teacherId === "t1" && item.studentId === "s1");
  if (conv) {
    navigate("messages", { conversationId: conv.id });
  } else {
    state.modal = { type: "message", classId };
    render();
  }
}

function sendMessage(conversationId) {
  const textarea = document.getElementById("message-input");
  const body = textarea?.value.trim();
  if (!body) return;
  const conv = state.data.conversations.find((item) => item.id === conversationId);
  const senderId = currentUserId();
  const recipientId = senderId === conv.teacherId ? conv.studentId : conv.teacherId;
  const now = new Date().toISOString();
  state.data.messages.push({ id: `msg-${Date.now()}`, conversationId, senderId, body, createdAt: now, readBy: [senderId] });
  conv.updatedAt = now;
  state.data.notifications.push({ id: `n-${Date.now()}`, userId: recipientId, type: "message", title: `New message from ${senderId === conv.teacherId ? teacherName(senderId) : studentName(senderId)}`, body: `${getClass(conv.classId).name} · ${body.slice(0, 72)}`, target: { view: "messages", conversationId }, createdAt: now, read: false });
  saveData();
  render();
}

function markConversationRead(conversationId) {
  state.data.messages.forEach((message) => {
    if (message.conversationId === conversationId && !message.readBy.includes(currentUserId())) message.readBy.push(currentUserId());
  });
  state.data.notifications.forEach((note) => {
    if (note.userId === currentUserId() && note.target?.conversationId === conversationId) note.read = true;
  });
  saveData();
}

function markAllRead() {
  state.data.notifications.forEach((note) => {
    if (note.userId === currentUserId()) note.read = true;
  });
  saveData();
  render();
}

function openNotification(id) {
  const note = state.data.notifications.find((item) => item.id === id);
  if (!note) return;
  note.read = true;
  state.notificationsOpen = false;
  if (note.target?.view === "messages") {
    markConversationRead(note.target.conversationId);
    navigate("dashboard");
  } else if (["announcements", "calendar", "analytics"].includes(note.target?.view)) {
    navigate("dashboard");
  } else if (note.target?.view === "assignment") {
    openAssignment(note.target.assignmentId, note.target.from || "dashboard");
  } else if (note.target?.view) {
    navigate(note.target.view);
  }
  saveData();
}

function createClass(data) {
  state.data.classes.push({ id: `c-${Date.now()}`, name: data.name, subject: data.subject, grade: data.grade, code: Math.random().toString(36).slice(2, 8).toUpperCase(), teacherId: currentUserId(), students: [] });
  state.modal = null;
  saveData();
  toast("Class created");
  navigate("classes");
}

function createAssignment(data, form) {
  const assignmentId = `a-${Date.now()}`;
  const rubricCriteria = form ? parseRubricCriteria(form) : [];
  state.data.assignments.push({
    id: assignmentId,
    classId: data.classId,
    title: data.title,
    category: data.category || "Homework",
    instructions: data.instructions,
    rubric: "",
    rubricCriteria,
    dueDate: data.dueDate,
    points: Number(data.points),
    type: data.type
  });
  const klass = getClass(data.classId);
  klass.students.forEach((studentId) => {
    state.data.notifications.push({
      id: `n-${Date.now()}-${studentId}`,
      userId: studentId,
      type: "assignment",
      title: "New assignment",
      body: `"${data.title}" in ${klass.name}`,
      target: { view: "assignment", assignmentId, from: "dashboard" },
      createdAt: new Date().toISOString(),
      read: false
    });
  });
  state.modal = null;
  state.view = "class";
  state.params = { classId: data.classId };
  state.back = { view: "classes", label: "Back to Classes" };
  state.success = {
    title: "Assignment posted",
    message: "Students will see it as a new assignment.",
    primary: { label: "Back to Queue", view: "dashboard" },
    secondary: { label: "View Class", type: "class", classId: data.classId }
  };
  saveData();
  render();
}

function createAnnouncement(data) {
  const announcementId = `ann-${Date.now()}`;
  const now = new Date().toISOString();
  const klass = getClass(data.classId);
  state.data.announcements.push({
    id: announcementId,
    classId: data.classId,
    teacherId: currentUserId(),
    title: data.title,
    body: data.body,
    createdAt: now
  });
  klass.students.forEach((studentId) => {
    state.data.notifications.push({
      id: `n-${Date.now()}-${studentId}`,
      userId: studentId,
      type: "announcement",
      title: `New announcement`,
      body: `${klass.name} · ${data.title}`,
      target: { view: "announcements", announcementId },
      createdAt: now,
      read: false
    });
  });
  state.modal = null;
  state.success = {
    title: "Announcement posted",
    message: "Students in this class can now read it.",
    primary: { label: "Back to Queue", view: "dashboard" },
    secondary: null
  };
  saveData();
  render();
}

function joinClass(data) {
  const klass = state.data.classes.find((item) => item.code.toLowerCase() === data.code.toLowerCase());
  if (!klass) return toast("Class code not found");
  if (!klass.students.includes(currentUserId())) klass.students.push(currentUserId());
  state.modal = null;
  saveData();
  toast(`Joined ${klass.name}`);
  navigate("classes");
}

function startMessage(data) {
  const classId = data.classId;
  const teacherId = currentRole() === "teacher" ? currentUserId() : data.personId;
  const studentId = currentRole() === "teacher" ? data.personId : currentUserId();
  let conv = state.data.conversations.find((item) => item.classId === classId && item.teacherId === teacherId && item.studentId === studentId);
  if (!conv) {
    conv = { id: `m-${Date.now()}`, classId, teacherId, studentId, updatedAt: new Date().toISOString() };
    state.data.conversations.push(conv);
  }
  state.modal = null;
  saveData();
  navigate("messages", { conversationId: conv.id });
  setTimeout(() => {
    const input = document.getElementById("message-input");
    if (input) {
      input.value = data.body;
      sendMessage(conv.id);
    }
  }, 0);
}

function returnGrade(assignmentId, data) {
  const submission = getSubmission(assignmentId);
  submission.status = "Returned";
  submission.grade = Number(data.grade);
  submission.feedback = data.feedback;
  submission.returnedAt = new Date().toISOString();
  const assignment = getAssignment(assignmentId);
  state.data.notifications.push({ id: `n-${Date.now()}`, userId: submission.studentId, type: "grade", title: "Grade submitted", body: `"${assignment.title}" — ${submission.grade} pts`, target: { view: "assignment", assignmentId, from: "dashboard" }, createdAt: new Date().toISOString(), read: false });
  state.modal = null;
  state.view = "dashboard";
  state.params = {};
  state.back = null;
  state.teacherWorkExpanded = false;
  state.notificationsOpen = false;
  state.success = {
    title: "Grade submitted",
    message: `${studentName(submission.studentId)} can now see your score and notes.`,
    primary: { label: "Back to Queue", view: "dashboard" },
    secondary: { label: "Stay Here", view: "assignment", params: { assignmentId } }
  };
  saveData();
  render();
}

function runSuccessAction(kind) {
  const target = state.success?.[kind];
  state.success = null;
  if (!target) return render();
  if (target.type === "class") {
    openClass(target.classId);
    return;
  }
  if (target.view === "assignment") {
    state.view = "assignment";
    state.params = target.params || {};
    render();
    return;
  }
  navigate(target.view || "dashboard", target.params || {});
}

function toast(message) {
  state.toast = message;
  setTimeout(() => {
    state.toast = null;
    render();
  }, 2200);
}

render();
