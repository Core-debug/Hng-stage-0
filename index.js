'use strict';

let todoState = {
    title: "Stage 1 Task",
    description: "Implement the testable todo card with proper data-testids, stateful logic, and accessibility features for Stage 1a.",
    status: "Pending",
    priority: "High",
    dueDate: "2026-04-18T12:00",
};

// Selectors
const container = document.querySelector('.container');
const titleEl = document.querySelector('.todo-title');
const descEl = document.querySelector('.description');
const statusSelect = document.querySelector('.status-control');
const priorityTag = document.querySelector('.priority-tag');
const priorityIndicator = document.querySelector('.priority-indicator');
const checkbox = document.querySelector('.task');
const displaySection = document.getElementById('display-section');
const editSection = document.getElementById('edit-section');
const overdueBadge = document.getElementById('overdue-indicator');

function updateUI() {
    titleEl.textContent = todoState.title;
    descEl.textContent = todoState.description;
    statusSelect.value = todoState.status;
    priorityTag.textContent = todoState.priority;

    // 1. Priority Border & Indicator Logic
    container.classList.remove('priority-high-border', 'priority-medium-border', 'priority-low-border');
    container.classList.add(`priority-${todoState.priority.toLowerCase()}-border`);

    // 2. Priority Tag & Dot Color Logic
    if (todoState.priority === 'High') {
        priorityTag.style.backgroundColor = '#fee2e2';
        priorityTag.style.color = '#b91c1c';
        priorityIndicator.style.backgroundColor = '#b91c1c';
    } else if (todoState.priority === 'Medium') {
        priorityTag.style.backgroundColor = '#fef3c7';
        priorityTag.style.color = '#92400e';
        priorityIndicator.style.backgroundColor = '#f59e0b';
    } else {
        priorityTag.style.backgroundColor = '#dcfce7';
        priorityTag.style.color = '#166534';
        priorityIndicator.style.backgroundColor = '#10b981';
    }

    // 3. Status Sync Logic
    const isDone = todoState.status === "Done";
    checkbox.checked = isDone;
    titleEl.classList.toggle('done-style', isDone);
    container.style.opacity = isDone ? "0.65" : "1";

    updateTimeLogic();
}

function updateTimeLogic() {
    const now = new Date();
    const due = new Date(todoState.dueDate);
    const diff = due - now;

    const dueStr = due.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    document.getElementById('display-due-date').textContent = `📅 Due ${dueStr}`;

    const timeRemainingEl = document.getElementById('display-time-remaining');

    if (todoState.status === "Done") {
        timeRemainingEl.textContent = "✅ Completed";
        timeRemainingEl.classList.remove('overdue-text');
        overdueBadge.style.display = 'none';
        return;
    }

    if (diff < 0) {
        overdueBadge.style.display = 'inline';
        timeRemainingEl.textContent = "⚠️ Overdue";
        timeRemainingEl.classList.add('overdue-text');
    } else {
        overdueBadge.style.display = 'none';
        timeRemainingEl.classList.remove('overdue-text');

        const mins = Math.floor(diff / (1000 * 60));
        const hours = Math.floor(mins / 60);
        const days = Math.floor(hours / 24);

        if (days > 0) timeRemainingEl.textContent = `⏳ ${days} days left`;
        else if (hours > 0) timeRemainingEl.textContent = `⏳ ${hours} hours left`;
        else timeRemainingEl.textContent = `⏳ ${mins} minutes left`;
    }
}

// Edit Mode Toggle
document.querySelector('.edit').addEventListener('click', () => {
    displaySection.style.display = 'none';
    editSection.style.display = 'block';
    editSection.innerHTML = `
        <div class="edit-form" data-testid="test-todo-edit-form">
            <label for="edit-title">Title</label>
            <input id="edit-title" data-testid="test-todo-edit-title-input" value="${todoState.title}">
            
            <label for="edit-desc">Description</label>
            <textarea id="edit-desc" data-testid="test-todo-edit-description-input">${todoState.description}</textarea>
            
            <label for="edit-priority">Priority</label>
            <select id="edit-priority" data-testid="test-todo-edit-priority-select">
                <option value="Low" ${todoState.priority === 'Low' ? 'selected' : ''}>Low</option>
                <option value="Medium" ${todoState.priority === 'Medium' ? 'selected' : ''}>Medium</option>
                <option value="High" ${todoState.priority === 'High' ? 'selected' : ''}>High</option>
            </select>

            <label for="edit-due">Due Date</label>
            <input type="datetime-local" id="edit-due" data-testid="test-todo-edit-due-date-input" value="${todoState.dueDate}">

            <div style="display:flex; gap:10px; margin-top:10px;">
                <button class="btn-save" data-testid="test-todo-save-button">Save</button>
                <button class="btn-cancel" data-testid="test-todo-cancel-button">Cancel</button>
            </div>
        </div>
    `;

    editSection.querySelector('.btn-save').onclick = () => {
        todoState.title = document.getElementById('edit-title').value;
        todoState.description = document.getElementById('edit-desc').value;
        todoState.priority = document.getElementById('edit-priority').value;
        todoState.dueDate = document.getElementById('edit-due').value;
        exitEdit();
    };
    editSection.querySelector('.btn-cancel').onclick = exitEdit;
});

function exitEdit() {
    editSection.style.display = 'none';
    displaySection.style.display = 'block';

    // Reset Collapse on Save
    const section = document.getElementById('collapsible-section');
    const toggle = document.getElementById('expand-toggle');
    section.classList.add('collapsed');
    toggle.textContent = "Show More";
    toggle.setAttribute('aria-expanded', 'false');

    updateUI();
}

// Checkbox and Status Control Sync
checkbox.addEventListener('change', (e) => {
    todoState.status = e.target.checked ? "Done" : "Pending";
    updateUI();
});

statusSelect.addEventListener('change', (e) => {
    todoState.status = e.target.value;
    updateUI();
});

// Expand/Collapse
document.getElementById('expand-toggle').addEventListener('click', (e) => {
    const section = document.getElementById('collapsible-section');
    const isExpanded = e.target.getAttribute('aria-expanded') === 'true';
    e.target.setAttribute('aria-expanded', !isExpanded);
    section.classList.toggle('collapsed');
    e.target.textContent = isExpanded ? "Show More" : "Show Less";
});

// Auto-update time every minute
setInterval(updateTimeLogic, 60000);

// Initialize
updateUI();