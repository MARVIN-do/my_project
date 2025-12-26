const API_USERS = "http://localhost:5000/api/users";
const API_INCIDENTS = "http://localhost:5000/api/incidents";

// === LOGIN ===
function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (user === "admin" && pass === "admin123") {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("dashboardPage").style.display = "flex";
    renderUsers();
    renderIncidents();
  } else {
    alert("Invalid credentials!");
  }
}

function logout() {
  document.getElementById("dashboardPage").style.display = "none";
  document.getElementById("loginPage").style.display = "flex";
}

// === USER MANAGEMENT ===
async function addUser() {
  const name = document.getElementById("newUserName").value.trim();
  const email = document.getElementById("newUserEmail").value.trim();
  const role = document.getElementById("newUserRole").value;

  if (!name || !email) {
    alert("⚠️ Please fill in all fields.");
    return;
  }

  try {
    const res = await fetch(API_USERS, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, role }),
    });
    const data = await res.json();

    if (!res.ok) {
      alert("❌ " + data.message);
      return;
    }

    alert("✅ " + data.message);
    renderUsers();

    document.getElementById("newUserName").value = "";
    document.getElementById("newUserEmail").value = "";
  } catch (error) {
    console.error("Error adding user:", error);
    alert("⚠️ Unable to connect to backend.");
  }
}

async function renderUsers() {
  const tbody = document.getElementById("userTableBody");
  tbody.innerHTML = "";

  try {
    const res = await fetch(API_USERS);
    const users = await res.json();

    users.forEach((user) => {
      const row = `
        <tr>
          <td>${user.name}</td>
          <td>${user.email}</td>
          <td>${user.role}</td>
          <td><button onclick="deleteUser('${user._id}')">Delete</button></td>
        </tr>`;
      tbody.innerHTML += row;
    });
  } catch (error) {
    console.error("Error fetching users:", error);
  }
}

async function deleteUser(id) {
  if (!confirm("Are you sure you want to delete this user?")) return;
  try {
    await fetch(`${API_USERS}/${id}`, { method: "DELETE" });
    renderUsers();
  } catch (err) {
    console.error("Error deleting user:", err);
  }
}

// === INCIDENT MANAGEMENT ===
async function addIncident() {
  const title = document.getElementById("incidentTitle").value.trim();
  const severity = document.getElementById("incidentSeverity").value;
  const status = document.getElementById("incidentStatus").value;
  const assignedTo = document.getElementById("incidentAssigned").value.trim();

  if (!title || !assignedTo) {
    alert("⚠️ Please fill all fields.");
    return;
  }

  try {
    const res = await fetch(API_INCIDENTS, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, severity, status, assignedTo }),
    });
    const data = await res.json();

    if (!res.ok) {
      alert("❌ " + data.message);
      return;
    }

    alert("✅ " + data.message);
    renderIncidents();

    document.getElementById("incidentTitle").value = "";
    document.getElementById("incidentAssigned").value = "";
  } catch (error) {
    console.error("Error adding incident:", error);
    alert("⚠️ Backend not reachable.");
  }
}

async function renderIncidents() {
  const tbody = document.getElementById("incidentTableBody");
  tbody.innerHTML = "";

  try {
    const res = await fetch(API_INCIDENTS);
    const incidents = await res.json();

    incidents.forEach((incident) => {
      const row = `
        <tr>
          <td>${incident.title}</td>
          <td class="severity-${incident.severity}">${incident.severity}</td>
          <td>${incident.status}</td>
          <td>${incident.assignedTo}</td>
          <td><button onclick="deleteIncident('${incident._id}')">Delete</button></td>
        </tr>`;
      tbody.innerHTML += row;
    });
  } catch (error) {
    console.error("Error fetching incidents:", error);
  }
}

async function deleteIncident(id) {
  if (!confirm("Are you sure you want to delete this incident?")) return;
  try {
    await fetch(`${API_INCIDENTS}/${id}`, { method: "DELETE" });
    renderIncidents();
  } catch (err) {
    console.error("Error deleting incident:", err);
  }
}
