// Spring Boot API Base URL
const API_URL = "/api/patients";

// HTML Elements
const patientForm = document.getElementById("patientForm");
const patientTable = document.getElementById("patientTable");
const messageBox = document.getElementById("message");

let patients = [];


// Show Message
function showMessage(message, type) {

    messageBox.textContent = message;
    messageBox.className = "message " + type;

    setTimeout(() => {
        messageBox.className = "message";
        messageBox.textContent = "";
    }, 4000);
}


// Load All Patients - GET
async function loadPatients() {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch patients");
        }

        patients = await response.json();

        displayPatients(patients);
        updateStatistics(patients);

    } catch (error) {

        console.error(error);

        patientTable.innerHTML = `
            <tr>
                <td colspan="7" class="empty-state">
                    Unable to connect to server.
                </td>
            </tr>
        `;

    }
}


// Display Patients
function displayPatients(data) {

    patientTable.innerHTML = "";

    document.getElementById("recordCount").textContent =
        `Showing ${data.length} patients`;

    if (data.length === 0) {

        patientTable.innerHTML = `
            <tr>
                <td colspan="7" class="empty-state">
                    No patients found.
                </td>
            </tr>
        `;

        return;
    }

    data.forEach(patient => {

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.className = "patient-name";
        nameCell.textContent = patient.name;

        const emailCell = document.createElement("td");
        emailCell.textContent = patient.email;

        const phoneCell = document.createElement("td");
        phoneCell.textContent = patient.phone;

        const idCell = document.createElement("td");
        idCell.textContent = patient.id;

        const ageCell = document.createElement("td");
        ageCell.textContent = patient.age;

        const genderCell = document.createElement("td");

        const genderBadge = document.createElement("span");

        const genderClass =
            patient.gender.toLowerCase() === "male"
                ? "gender-male"
                : patient.gender.toLowerCase() === "female"
                    ? "gender-female"
                    : "gender-other";

        genderBadge.className = "gender-badge " + genderClass;
        genderBadge.textContent = patient.gender;

        genderCell.appendChild(genderBadge);

        const actionCell = document.createElement("td");

        const actions = document.createElement("div");
        actions.className = "action-buttons";

        // Edit Button - PUT
        const editButton = document.createElement("button");
        editButton.className = "action-btn edit-btn";
        editButton.textContent = "Edit";

        editButton.addEventListener("click", () => {
            editPatient(patient.id);
        });

        // Quick Update Button - PATCH
        const patchButton = document.createElement("button");
        patchButton.className = "action-btn patch-btn";
        patchButton.textContent = "Quick Edit";

        patchButton.addEventListener("click", () => {
            quickUpdatePatient(patient.id);
        });

        // Delete Button
        const deleteButton = document.createElement("button");
        deleteButton.className = "action-btn delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            deletePatient(patient.id);
        });

        actions.append(editButton, patchButton, deleteButton);
        actionCell.appendChild(actions);

        row.append(
            idCell,
            nameCell,
            emailCell,
            phoneCell,
            ageCell,
            genderCell,
            actionCell
        );

        patientTable.appendChild(row);

    });

}


// Update Dashboard Statistics
function updateStatistics(data) {

    document.getElementById("totalPatients").textContent =
        data.length;

    document.getElementById("malePatients").textContent =
        data.filter(p => p.gender.toLowerCase() === "male").length;

    document.getElementById("femalePatients").textContent =
        data.filter(p => p.gender.toLowerCase() === "female").length;

    document.getElementById("otherPatients").textContent =
        data.filter(p =>
            !["male", "female"].includes(p.gender.toLowerCase())
        ).length;

}


// POST - Register Patient
// PUT - Update Complete Patient
patientForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const id = document.getElementById("patientId").value;

    const patient = {

        name: document.getElementById("name").value.trim(),

        email: document.getElementById("email").value.trim(),

        phone: document.getElementById("phone").value.trim(),

        age: Number(document.getElementById("age").value),

        gender: document.getElementById("gender").value

    };

    const isEditing = id !== "";

    const url = isEditing
        ? `${API_URL}/${id}`
        : `${API_URL}/register`;

    const method = isEditing ? "PUT" : "POST";

    try {

        const response = await fetch(url, {

            method: method,

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(patient)

        });

        if (!response.ok) {

            const errorData = await response.json().catch(() => null);

            throw new Error(
                errorData?.detail ||
                errorData?.message ||
                "Request failed. Please check patient details."
            );

        }

        showMessage(
            isEditing
                ? "Patient updated successfully!"
                : "Patient registered successfully!",
            "success"
        );

        resetForm();

        await loadPatients();

    } catch (error) {

        showMessage(error.message, "error");

        console.error(error);

    }

});


// Edit Patient - GET Single Patient
async function editPatient(id) {

    try {

        const response = await fetch(`${API_URL}/${id}`);

        if (!response.ok) {
            throw new Error("Patient not found");
        }

        const patient = await response.json();

        document.getElementById("patientId").value = patient.id;

        document.getElementById("name").value = patient.name;

        document.getElementById("email").value = patient.email;

        document.getElementById("phone").value = patient.phone;

        document.getElementById("age").value = patient.age;

        document.getElementById("gender").value = patient.gender;

        document.getElementById("formTitle").textContent =
            "Update Patient Details";

        document.getElementById("formBadge").textContent =
            "EDIT PATIENT";

        document.getElementById("submitBtn").textContent =
            "Update Patient";

        document.getElementById("cancelBtn").classList.remove("hidden");

        document.getElementById("register").scrollIntoView({
            behavior: "smooth"
        });

    } catch (error) {

        showMessage(error.message, "error");

    }

}


// PATCH - Quick Update Patient
async function quickUpdatePatient(id) {

    const patient = patients.find(p => p.id === id);

    if (!patient) return;

    const newName = prompt(
        "Enter updated patient name:",
        patient.name
    );

    if (newName === null) return;

    if (!newName.trim()) {
        showMessage("Patient name cannot be empty.", "error");
        return;
    }

    try {

        const response = await fetch(`${API_URL}/${id}`, {

            method: "PATCH",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: newName.trim()
            })

        });

        if (!response.ok) {
            throw new Error("Unable to update patient");
        }

        showMessage("Patient partially updated successfully!", "success");

        await loadPatients();

    } catch (error) {

        showMessage(error.message, "error");

    }

}


// DELETE - Delete Patient
async function deletePatient(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this patient?"
    );

    if (!confirmDelete) return;

    try {

        const response = await fetch(`${API_URL}/${id}`, {

            method: "DELETE"

        });

        if (!response.ok) {
            throw new Error("Unable to delete patient");
        }

        showMessage("Patient deleted successfully!", "success");

        await loadPatients();

    } catch (error) {

        showMessage(error.message, "error");

    }

}


// Reset Form
function resetForm() {

    patientForm.reset();

    document.getElementById("patientId").value = "";

    document.getElementById("formTitle").textContent =
        "Register New Patient";

    document.getElementById("formBadge").textContent =
        "NEW PATIENT";

    document.getElementById("submitBtn").textContent =
        "Register Patient";

    document.getElementById("cancelBtn").classList.add("hidden");

}


// Show Registration Form
function showRegistrationForm() {

    resetForm();

    document.getElementById("register").scrollIntoView({
        behavior: "smooth"
    });

}


// Search Patients
document.getElementById("searchInput").addEventListener(
    "input",
    function() {

        const searchValue = this.value.toLowerCase();

        const filteredPatients = patients.filter(patient => {

            return (

                patient.name.toLowerCase().includes(searchValue) ||

                patient.email.toLowerCase().includes(searchValue) ||

                patient.phone.includes(searchValue) ||

                String(patient.id).includes(searchValue)

            );

        });

        displayPatients(filteredPatients);

    }
);


// Mobile Sidebar Toggle
document.getElementById("menuToggle").addEventListener(
    "click",
    function() {

        document.getElementById("sidebar").classList.toggle("open");

    }
);


// Navigation Active State
document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", function() {

        document.querySelectorAll(".nav-link").forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

        document.getElementById("sidebar").classList.remove("open");

    });

});


// Load Patients When Website Opens
document.addEventListener("DOMContentLoaded", loadPatients);