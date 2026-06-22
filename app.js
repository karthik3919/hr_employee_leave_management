// --- SEED DATA DEFINITIONS ---
const DEFAULT_EMPLOYEES = [
  {
    id: "EMP001",
    name: "Alice Smith",
    role: "Senior Software Engineer",
    balances: {
      Annual: 18,
      Sick: 9,
      Casual: 6,
      Unpaid: 99
    },
    limits: {
      Annual: 25,
      Sick: 12,
      Casual: 10,
      Unpaid: 99
    }
  },
  {
    id: "EMP002",
    name: "Bob Jones",
    role: "UX Design Lead",
    balances: {
      Annual: 5,
      Sick: 8,
      Casual: 3,
      Unpaid: 99
    },
    limits: {
      Annual: 20,
      Sick: 12,
      Casual: 10,
      Unpaid: 99
    }
  },
  {
    id: "EMP003",
    name: "Charlie Doe",
    role: "HR Coordinator",
    balances: {
      Annual: 12,
      Sick: 11,
      Casual: 7,
      Unpaid: 99
    },
    limits: {
      Annual: 20,
      Sick: 12,
      Casual: 10,
      Unpaid: 99
    }
  },
  {
    id: "EMP004",
    name: "Diana Prince",
    role: "Senior Product Manager",
    balances: {
      Annual: 22,
      Sick: 12,
      Casual: 9,
      Unpaid: 99
    },
    limits: {
      Annual: 25,
      Sick: 12,
      Casual: 10,
      Unpaid: 99
    }
  }
];

const DEFAULT_REQUESTS = [
  {
    id: "REQ-1001",
    employeeId: "EMP001",
    employeeName: "Alice Smith",
    type: "Annual",
    startDate: "2026-07-10",
    endDate: "2026-07-17",
    days: 6,
    reason: "Summer family trip to Europe.",
    status: "Approved",
    remarks: "Approved by HR Team. Have a wonderful holiday!"
  },
  {
    id: "REQ-1002",
    employeeId: "EMP002",
    employeeName: "Bob Jones",
    type: "Sick",
    startDate: "2026-06-15",
    endDate: "2026-06-16",
    days: 2,
    reason: "Dental cleaning and root canal surgery.",
    status: "Approved",
    remarks: "Standard medical leave. Doctor's certificate provided."
  },
  {
    id: "REQ-1003",
    employeeId: "EMP001",
    employeeName: "Alice Smith",
    type: "Casual",
    startDate: "2026-07-02",
    endDate: "2026-07-02",
    days: 1,
    reason: "Moving apartments and personal banking.",
    status: "Pending",
    remarks: ""
  },
  {
    id: "REQ-1004",
    employeeId: "EMP003",
    employeeName: "Charlie Doe",
    type: "Annual",
    startDate: "2026-08-03",
    endDate: "2026-08-07",
    days: 5,
    reason: "Attending friend's wedding out of state.",
    status: "Pending",
    remarks: ""
  },
  {
    id: "REQ-1005",
    employeeId: "EMP002",
    employeeName: "Bob Jones",
    type: "Casual",
    startDate: "2026-05-10",
    endDate: "2026-05-12",
    days: 3,
    reason: "Home construction supervision and utility setup.",
    status: "Rejected",
    remarks: "Rejected due to critical product launch. Please reschedule if possible."
  }
];

// --- APP STATE ---
let appState = {
  currentRole: 'employee',
  currentEmployeeId: 'EMP001',
  employees: [],
  requests: []
};

// --- INITIALIZATION ---
document.addEventListener("DOMContentLoaded", () => {
  // Load state from localStorage or initialize with seed data
  initData();
  
  // Populate selectors
  populateEmployeeDropdowns();
  
  // Initialize form date inputs to tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];
  
  const startInput = document.getElementById("leave-start-date");
  const endInput = document.getElementById("leave-end-date");
  if (startInput) startInput.value = tomorrowStr;
  if (endInput) endInput.value = tomorrowStr;

  // Set min dates to prevent past leave applications easily (optional, but good UX)
  // startInput.min = tomorrowStr;
  // endInput.min = tomorrowStr;

  // Render current views
  renderAll();
  
  // Hook filter events
  const filterSearch = document.getElementById("hr-filter-search");
  if (filterSearch) {
    filterSearch.addEventListener("keydown", (e) => {
      if (e.key === "Enter") e.preventDefault();
    });
  }
  
  showToast("Application loaded successfully", "success");
});

// --- STATE MANAGEMENT ---
function initData() {
  const savedEmployees = localStorage.getItem("hr_leave_employees");
  const savedRequests = localStorage.getItem("hr_leave_requests");
  
  if (savedEmployees && savedRequests) {
    appState.employees = JSON.parse(savedEmployees);
    appState.requests = JSON.parse(savedRequests);
  } else {
    // Seed database
    appState.employees = JSON.parse(JSON.stringify(DEFAULT_EMPLOYEES));
    appState.requests = JSON.parse(JSON.stringify(DEFAULT_REQUESTS));
    saveState();
  }
}

function saveState() {
  localStorage.setItem("hr_leave_employees", JSON.stringify(appState.employees));
  localStorage.setItem("hr_leave_requests", JSON.stringify(appState.requests));
}

function resetState() {
  localStorage.removeItem("hr_leave_employees");
  localStorage.removeItem("hr_leave_requests");
  initData();
  populateEmployeeDropdowns();
  
  // Reset fields
  document.getElementById("leave-apply-form").reset();
  
  // Set default dates
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];
  document.getElementById("leave-start-date").value = tomorrowStr;
  document.getElementById("leave-end-date").value = tomorrowStr;
  
  // Render
  renderAll();
  showToast("Application data reset to default seed.", "warning");
}

// --- UTILITIES ---
function calculateWorkingDays(startDateStr, endDateStr) {
  const start = new Date(startDateStr);
  const end = new Date(endDateStr);
  if (isNaN(start) || isNaN(end) || start > end) return 0;
  
  let count = 0;
  const current = new Date(start);
  while (current <= end) {
    const dayOfWeek = current.getDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) { // 0 = Sunday, 6 = Saturday
      count++;
    }
    current.setDate(current.getDate() + 1);
  }
  return count;
}

// --- RENDERING ENGINE ---
function renderAll() {
  if (appState.currentRole === 'employee') {
    renderEmployeeView();
  } else {
    renderHRView();
  }
}

function switchRole(role) {
  appState.currentRole = role;
  
  // DOM active classes
  const empBtn = document.getElementById("btn-role-employee");
  const hrBtn = document.getElementById("btn-role-hr");
  const empSection = document.getElementById("employee-view");
  const hrSection = document.getElementById("hr-view");
  
  if (role === 'employee') {
    empBtn.classList.add("active");
    hrBtn.classList.remove("active");
    empSection.classList.add("active");
    hrSection.classList.remove("active");
  } else {
    empBtn.classList.remove("active");
    hrBtn.classList.add("active");
    empSection.classList.remove("active");
    hrSection.classList.add("active");
  }
  
  renderAll();
}

// Populate dropdown selectors
function populateEmployeeDropdowns() {
  const profileSelect = document.getElementById("employee-profile-select");
  const hrEmployeeFilter = document.getElementById("hr-filter-employee");
  
  if (profileSelect) {
    profileSelect.innerHTML = appState.employees.map(emp => 
      `<option value="${emp.id}" ${emp.id === appState.currentEmployeeId ? 'selected' : ''}>${emp.name}</option>`
    ).join("");
  }
  
  if (hrEmployeeFilter) {
    hrEmployeeFilter.innerHTML = `<option value="all">All Employees</option>` + 
      appState.employees.map(emp => `<option value="${emp.id}">${emp.name}</option>`).join("");
  }
}

function onEmployeeProfileChange(val) {
  appState.currentEmployeeId = val;
  renderEmployeeView();
  showToast(`Switched profile view to ${getActiveEmployee().name}`, "success");
}

function getActiveEmployee() {
  return appState.employees.find(e => e.id === appState.currentEmployeeId) || appState.employees[0];
}

// --- EMPLOYEE VIEW RENDERER ---
function renderEmployeeView() {
  const employee = getActiveEmployee();
  if (!employee) return;
  
  // Set Profile Avatar and Texts
  document.getElementById("emp-avatar").innerText = employee.name.charAt(0);
  document.getElementById("emp-welcome-name").innerText = `Welcome, ${employee.name}`;
  document.getElementById("emp-welcome-role").innerText = employee.role;
  
  // Render Leave Balances
  const balancesContainer = document.getElementById("balances-container");
  if (balancesContainer) {
    balancesContainer.innerHTML = Object.keys(employee.balances).map(type => {
      const balance = employee.balances[type];
      const limit = employee.limits[type];
      const typeLower = type.toLowerCase();
      
      let balanceDisplay = balance;
      let limitDisplay = `Limit: ${limit} days`;
      if (type === 'Unpaid') {
        balanceDisplay = '∞';
        limitDisplay = 'No limit';
      }
      
      return `
        <div class="balance-box ${typeLower}">
          <div class="balance-count">${balanceDisplay}</div>
          <div class="balance-label">${type} Leave</div>
          <div class="balance-limit">${limitDisplay}</div>
        </div>
      `;
    }).join("");
  }
  
  // Render History table for this employee
  const employeeHistoryTable = document.getElementById("employee-history-table");
  if (employeeHistoryTable) {
    const employeeRequests = appState.requests.filter(req => req.employeeId === employee.id);
    
    if (employeeRequests.length === 0) {
      employeeHistoryTable.innerHTML = `
        <tr>
          <td colspan="6" class="empty-state">
            <div class="empty-state-icon">📁</div>
            <p>You have not submitted any leave requests yet.</p>
          </td>
        </tr>
      `;
    } else {
      employeeHistoryTable.innerHTML = employeeRequests.slice().reverse().map(req => {
        const typeLower = req.type.toLowerCase();
        const statusLower = req.status.toLowerCase();
        const remarksContent = req.remarks ? req.remarks : `<span style="color: var(--text-muted); font-style: italic;">No comments</span>`;
        
        return `
          <tr>
            <td><span class="type-badge ${typeLower}">${req.type}</span></td>
            <td>
              <div style="font-weight: 500;">${formatDateString(req.startDate)} to ${formatDateString(req.endDate)}</div>
            </td>
            <td>${req.days} day${req.days > 1 ? 's' : ''}</td>
            <td>${escapeHtml(req.reason)}</td>
            <td><span class="badge ${statusLower}">${req.status}</span></td>
            <td>${escapeHtml(remarksContent)}</td>
          </tr>
        `;
      }).join("");
    }
  }
  
  // Validate Form State initially
  validateLeaveForm();
}

// --- HR ADMIN VIEW RENDERER ---
function renderHRView() {
  // Update Analytics Counter Box
  const total = appState.requests.length;
  const pending = appState.requests.filter(r => r.status === 'Pending').length;
  const approved = appState.requests.filter(r => r.status === 'Approved').length;
  const rejected = appState.requests.filter(r => r.status === 'Rejected').length;
  
  document.getElementById("hr-stat-total").innerText = total;
  document.getElementById("hr-stat-pending").innerText = pending;
  document.getElementById("hr-stat-approved").innerText = approved;
  document.getElementById("hr-stat-rejected").innerText = rejected;
  
  // Render filters and filter the requests list
  applyFilters();
}

function applyFilters() {
  const searchQuery = document.getElementById("hr-filter-search").value.toLowerCase().trim();
  const filterEmployee = document.getElementById("hr-filter-employee").value;
  const filterType = document.getElementById("hr-filter-type").value;
  const filterStatus = document.getElementById("hr-filter-status").value;
  
  let filteredList = appState.requests;
  
  // Apply Employee filter
  if (filterEmployee !== 'all') {
    filteredList = filteredList.filter(req => req.employeeId === filterEmployee);
  }
  
  // Apply Type filter
  if (filterType !== 'all') {
    filteredList = filteredList.filter(req => req.type === filterType);
  }
  
  // Apply Status filter
  if (filterStatus !== 'all') {
    filteredList = filteredList.filter(req => req.status === filterStatus);
  }
  
  // Apply Search query (matches employee name or reason)
  if (searchQuery) {
    filteredList = filteredList.filter(req => 
      req.employeeName.toLowerCase().includes(searchQuery) ||
      req.reason.toLowerCase().includes(searchQuery)
    );
  }
  
  // Render table rows
  const hrTable = document.getElementById("hr-requests-table");
  if (!hrTable) return;
  
  if (filteredList.length === 0) {
    hrTable.innerHTML = `
      <tr>
        <td colspan="7" class="empty-state">
          <div class="empty-state-icon">🔍</div>
          <p>No leave requests found matching filters.</p>
        </td>
      </tr>
    `;
  } else {
    hrTable.innerHTML = filteredList.slice().reverse().map(req => {
      const typeLower = req.type.toLowerCase();
      const statusLower = req.status.toLowerCase();
      
      let actionHtml = '';
      if (req.status === 'Pending') {
        actionHtml = `
          <div class="action-buttons">
            <button class="action-btn approve" onclick="openCommentModal('${req.id}', 'approve')" title="Approve Request">✓</button>
            <button class="action-btn reject" onclick="openCommentModal('${req.id}', 'reject')" title="Reject Request">✕</button>
          </div>
        `;
      } else {
        actionHtml = `<span style="font-size: 0.8rem; color: var(--text-muted); font-style: italic;">Reviewed</span>`;
      }
      
      return `
        <tr>
          <td>
            <div style="font-weight: 600; color: var(--text-primary);">${req.employeeName}</div>
            <div style="font-size: 0.75rem; color: var(--text-muted);">${req.employeeId}</div>
          </td>
          <td><span class="type-badge ${typeLower}">${req.type}</span></td>
          <td>
            <div style="font-weight: 500;">${formatDateString(req.startDate)} to ${formatDateString(req.endDate)}</div>
          </td>
          <td>${req.days} day${req.days > 1 ? 's' : ''}</td>
          <td>
            <div>${escapeHtml(req.reason)}</div>
            ${req.remarks ? `<div style="font-size: 0.8rem; color: #b4b3f3; margin-top: 4px; border-left: 2px solid var(--primary); padding-left: 6px;">HR comment: ${escapeHtml(req.remarks)}</div>` : ''}
          </td>
          <td><span class="badge ${statusLower}">${req.status}</span></td>
          <td>${actionHtml}</td>
        </tr>
      `;
    }).join("");
  }
}

// --- FORM HANDLING & VALIDATIONS ---
function onDatesChanged() {
  validateLeaveForm();
}

function validateLeaveForm() {
  const type = document.getElementById("leave-type").value;
  const startDateStr = document.getElementById("leave-start-date").value;
  const endDateStr = document.getElementById("leave-end-date").value;
  const calcBanner = document.getElementById("form-calc-banner");
  const submitBtn = document.getElementById("btn-submit-request");
  
  if (!startDateStr || !endDateStr) {
    calcBanner.innerHTML = "ℹ️ Select dates to calculate total days requested.";
    calcBanner.style.color = "#b4b3f3";
    calcBanner.style.borderColor = "rgba(94, 92, 230, 0.3)";
    submitBtn.disabled = true;
    return;
  }
  
  const start = new Date(startDateStr);
  const end = new Date(endDateStr);
  
  if (start > end) {
    calcBanner.innerHTML = "⚠️ Error: Start Date cannot be after End Date.";
    calcBanner.style.color = "var(--color-rejected)";
    calcBanner.style.borderColor = "rgba(239, 68, 68, 0.3)";
    submitBtn.disabled = true;
    return;
  }
  
  const workingDays = calculateWorkingDays(startDateStr, endDateStr);
  
  if (workingDays === 0) {
    calcBanner.innerHTML = "⚠️ Error: Requested leave contains 0 business days (only weekends).";
    calcBanner.style.color = "var(--color-rejected)";
    calcBanner.style.borderColor = "rgba(239, 68, 68, 0.3)";
    submitBtn.disabled = true;
    return;
  }
  
  // Verify Balance
  const employee = getActiveEmployee();
  if (employee) {
    const currentBalance = employee.balances[type];
    
    if (type !== 'Unpaid' && workingDays > currentBalance) {
      calcBanner.innerHTML = `⚠️ Error: Requested ${workingDays} business days exceeds remaining ${type} Leave balance (${currentBalance} days).`;
      calcBanner.style.color = "var(--color-rejected)";
      calcBanner.style.borderColor = "rgba(239, 68, 68, 0.3)";
      submitBtn.disabled = true;
      return;
    }
  }
  
  // Normal state
  calcBanner.innerHTML = `✅ Total requested: <strong>${workingDays}</strong> business day${workingDays > 1 ? 's' : ''} (excluding weekends).`;
  calcBanner.style.color = "#a7f3d0";
  calcBanner.style.borderColor = "rgba(16, 185, 129, 0.3)";
  submitBtn.disabled = false;
}

function handleLeaveSubmit(event) {
  event.preventDefault();
  
  const type = document.getElementById("leave-type").value;
  const startDateStr = document.getElementById("leave-start-date").value;
  const endDateStr = document.getElementById("leave-end-date").value;
  const reason = document.getElementById("leave-reason").value.trim();
  const employee = getActiveEmployee();
  
  if (!employee) return;
  
  const workingDays = calculateWorkingDays(startDateStr, endDateStr);
  
  // Final checks
  if (workingDays <= 0) return;
  if (type !== 'Unpaid' && workingDays > employee.balances[type]) {
    showToast("Cannot apply: requested days exceed balance", "error");
    return;
  }
  
  // Create request object
  const newRequest = {
    id: "REQ-" + Math.floor(1000 + Math.random() * 9000),
    employeeId: employee.id,
    employeeName: employee.name,
    type: type,
    startDate: startDateStr,
    endDate: endDateStr,
    days: workingDays,
    reason: reason,
    status: "Pending",
    remarks: ""
  };
  
  // Push request and save
  appState.requests.push(newRequest);
  saveState();
  
  // Reset Form
  document.getElementById("leave-apply-form").reset();
  
  // Set default dates to tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];
  document.getElementById("leave-start-date").value = tomorrowStr;
  document.getElementById("leave-end-date").value = tomorrowStr;
  
  // Update views
  renderEmployeeView();
  
  showToast("Leave request submitted successfully!", "success");
}

// --- REVIEW ACTIONS (HR APPROVAL/REJECTION MODAL) ---
function openCommentModal(requestId, actionType) {
  const request = appState.requests.find(r => r.id === requestId);
  if (!request) return;
  
  document.getElementById("modal-request-id").value = requestId;
  document.getElementById("modal-action-type").value = actionType;
  
  const modalTitle = document.getElementById("modal-title");
  const modalSubmitBtn = document.getElementById("modal-submit-btn");
  const modalCommentText = document.getElementById("modal-comment-text");
  
  modalCommentText.value = ""; // Reset
  
  if (actionType === 'approve') {
    modalTitle.innerHTML = `🌿 Approve Request for ${request.employeeName}`;
    modalSubmitBtn.innerText = "Approve Request";
    modalSubmitBtn.className = "btn btn-success";
  } else {
    modalTitle.innerHTML = `❌ Reject Request for ${request.employeeName}`;
    modalSubmitBtn.innerText = "Reject Request";
    modalSubmitBtn.className = "btn btn-danger";
  }
  
  document.getElementById("comment-modal").classList.add("active");
}

function closeCommentModal() {
  document.getElementById("comment-modal").classList.remove("active");
}

function submitReviewAction() {
  const requestId = document.getElementById("modal-request-id").value;
  const actionType = document.getElementById("modal-action-type").value;
  const commentText = document.getElementById("modal-comment-text").value.trim();
  
  const request = appState.requests.find(r => r.id === requestId);
  if (!request) return;
  
  const employee = appState.employees.find(emp => emp.id === request.employeeId);
  
  if (actionType === 'approve') {
    // If approving, deduct leaves from employee balance
    if (employee && request.type !== 'Unpaid') {
      const type = request.type;
      if (employee.balances[type] >= request.days) {
        employee.balances[type] -= request.days;
      } else {
        // Double check balance just in case it was altered
        showToast("Error: Employee doesn't have enough balance now.", "error");
        closeCommentModal();
        return;
      }
    }
    request.status = 'Approved';
    request.remarks = commentText ? commentText : "Approved.";
    showToast(`Request ${requestId} approved!`, "success");
  } else {
    request.status = 'Rejected';
    request.remarks = commentText ? commentText : "Rejected by HR Manager.";
    showToast(`Request ${requestId} rejected.`, "error");
  }
  
  saveState();
  closeCommentModal();
  renderHRView();
}

// --- SYSTEM TOAST NOTIFICATIONS ---
function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  if (!container) return;
  
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  
  let icon = "ℹ️";
  if (type === "success") icon = "✅";
  else if (type === "error") icon = "❌";
  else if (type === "warning") icon = "⚠️";
  
  toast.innerHTML = `
    <span>${icon}</span>
    <span>${message}</span>
    <span class="toast-close" onclick="this.parentElement.remove()">×</span>
  `;
  
  container.appendChild(toast);
  
  // Auto-remove after 4 seconds
  setTimeout(() => {
    toast.style.animation = "slideInRight 0.3s cubic-bezier(0.4, 0, 0.2, 1) reverse forwards";
    setTimeout(() => {
      if (toast.parentElement) {
        toast.remove();
      }
    }, 300);
  }, 4000);
}

// --- TEXT FORMATTING HELPERS ---
function formatDateString(dateStr) {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  if (isNaN(date)) return dateStr;
  
  // Format options: "Jan 15, 2026"
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}

function escapeHtml(text) {
  if (!text) return "";
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.toString().replace(/[&<>"']/g, function(m) { return map[m]; });
}
