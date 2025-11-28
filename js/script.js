alert("JS CONNECTED");

// Ambil elemen
const taskInput = document.getElementById("taskinput");
const dateInput = document.getElementById("dateinput");
const addBtn = document.getElementById("addBtn");
const filterBtn = document.getElementById("filterBtn");
const deleteAllBtn = document.getElementById("deleteAllBtn");
const taskList = document.getElementById("tasklist");

let tasks = [];
let filterMode = "all"; // all | done | pending

// Render Task
function renderTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {
        if (filterMode === "done") return task.done === true;
        if (filterMode === "pending") return task.done === false;
        return true; // all
    });

    if (filteredTasks.length === 0) {
        taskList.innerHTML = `<tr><td colspan="4" class="empty">No task found</td></tr>`;
        return;
    }

    filteredTasks.forEach((task, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${task.text}</td>
            <td>${task.date || "-"}</td>
            <td>
                <button class="statusBtn" data-index="${index}">
                    ${task.done ? "Done" : "Pending"}
                </button>
            </td>
            <td>
                <button class="deleteBtn" data-index="${index}">Delete</button>
            </td>
        `;

        taskList.appendChild(row);
    });

    addEvents();
}

// Tambah event listener untuk tombol status & delete
function addEvents() {
    document.querySelectorAll(".statusBtn").forEach(btn => {
        btn.addEventListener("click", e => {
            let i = e.target.dataset.index;
            tasks[i].done = !tasks[i].done;
            renderTasks();
        });
    });

    document.querySelectorAll(".deleteBtn").forEach(btn => {
        btn.addEventListener("click", e => {
            let i = e.target.dataset.index;
            tasks.splice(i, 1);
            renderTasks();
        });
    });
}

// Event Tambah Task
addBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();
    const date = dateInput.value;

    if (text === "") {
        alert("Isi dulu task-nya!");
        return;
    }

    tasks.push({
        text: text,
        date: date,
        done: false
    });

    taskInput.value = "";
    dateInput.value = "";

    renderTasks();
});

// Filter
filterBtn.addEventListener("click", () => {
    if (filterMode === "all") filterMode = "pending";
    else if (filterMode === "pending") filterMode = "done";
    else filterMode = "all";

    filterBtn.textContent = `FILTER: ${filterMode.toUpperCase()}`;
    renderTasks();
});

// Hapus Semua
deleteAllBtn.addEventListener("click", () => {
    if (confirm("Yakin mau hapus semua task?")) {
        tasks = [];
        renderTasks();
    }
});

// Render awal
renderTasks();
