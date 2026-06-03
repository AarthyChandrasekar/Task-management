// ======================
// REGISTER USER
// ======================

async function register() {

    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (!username || !email || !password) {
        alert("Please fill all fields");
        return;
    }

    try {

        const response = await fetch("/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username,
                email,
                password
            })
        });

        const data = await response.json();

        alert(data.message);

        if (data.message === "Registration Successful") {
            window.location.href = "login.html";
        }

    } catch (error) {

        console.error(error);
        alert("Registration Failed");

    }
}

// ======================
// LOGIN USER
// ======================

async function login() {

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    if (!email || !password) {
        alert("Please enter email and password");
        return;
    }

    try {

        const response = await fetch("/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        const data = await response.json();

        alert(data.message);

        if (data.success) {

            localStorage.setItem("userId", data.userId);

            window.location.href = "dashboard.html";
        }

    } catch (error) {

        console.error(error);
        alert("Login Failed");

    }
}

// ======================
// ADD TASK
// ======================

async function addTask() {

    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;

    const userId = localStorage.getItem("userId");

    if (!title || !description) {
        alert("Please fill all fields");
        return;
    }

    try {

        const response = await fetch("/addTask", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title,
                description,
                userId
            })
        });

        const data = await response.json();

        alert(data.message);

        loadTasks();

        document.getElementById("title").value = "";
        document.getElementById("description").value = "";

    } catch (error) {

        console.error(error);
        alert("Task Creation Failed");

    }
}

// ======================
// LOAD TASKS
// ======================

async function loadTasks() {

    const userId = localStorage.getItem("userId");

    try {

        const response =
        await fetch(`/tasks/${userId}`);

        const tasks = await response.json();

        const taskContainer =
        document.getElementById("taskList");

        if (!taskContainer) return;

        taskContainer.innerHTML = "";

        tasks.forEach(task => {

            taskContainer.innerHTML += `
                <div class="task-card">
                    <h3>${task.title}</h3>
                    <p>${task.description}</p>

                    <button
                    onclick="deleteTask(${task.id})">
                    Delete
                    </button>
                </div>
            `;

        });

    } catch (error) {

        console.error(error);

    }
}

// ======================
// DELETE TASK
// ======================

async function deleteTask(id) {

    try {

        const response =
        await fetch(`/deleteTask/${id}`, {
            method: "DELETE"
        });

        const data = await response.json();

        alert(data.message);

        loadTasks();

    } catch (error) {

        console.error(error);

    }
}

// ======================
// AUTO LOAD TASKS
// ======================

window.onload = () => {

    if (document.getElementById("taskList")) {
        loadTasks();
    }

};