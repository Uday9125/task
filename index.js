let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function addTask() {
    const name = document.getElementById("taskInput").value.trim();
    const date = document.getElementById("dateInput").value;

    if (!name || !date) {
        alert("⚠️ Please enter both task and deadline");
        return;
    }

    tasks.push({
        name,
        date
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));

    document.getElementById("taskInput").value = "";
    document.getElementById("dateInput").value = "";

    renderTasks();

}

function renderTasks() {
    const list = document.getElementById("taskList");
    list.innerHTML = "";
    const today = new Date().toISOString().split("T")[0];

    tasks.forEach((t, i) => {
        let cls = "green";
        if (t.date === today) cls = "yellow";
        if (t.date < today) cls = "red";

        const div = document.createElement("div");
        div.className = `task ${cls}`;
        div.innerHTML = `
       <span><strong>${t.name}</strong> - ${t.date}</span>
       <button onclick="deleteTask(${i})">❌</button>
     `;
        list.appendChild(div);
    });
}


function deleteTask(i) {
    tasks.splice(i, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}

// 🕛 Function to schedule re-render at midnight
function scheduleMidnightUpdate() {
    const now = new Date();
    const tomorrow = new Date();

    // set to tomorrow 00:00:00
    tomorrow.setHours(24, 0, 0, 0);

    const msUntilMidnight = tomorrow.getTime() - now.getTime();

    setTimeout(() => {
        renderTasks();
        scheduleMidnightUpdate(); // reschedule for next day
    }, msUntilMidnight);
}

// Initial load
renderTasks();
scheduleMidnightUpdate();