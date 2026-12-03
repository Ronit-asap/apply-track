
// ======================================
// 1. SELECTING HTML ELEMENTS
// ======================================

const addApplicationBtn = document.getElementById("addApplicationBtn");

const applicationModal = document.getElementById("applicationModal");

const closeModalBtn = document.getElementById("closeModalBtn");

const applicationForm = document.getElementById("applicationForm");
const applicationNotes = document.getElementById("applicationNotes");

const applicationList = document.getElementById("applicationList");

const emptyMessage = document.getElementById("emptyMessage");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const sortByDate = document.getElementById("sortByDate");
const dashboardLink = document.getElementById("dashboardLink");
const applicationsLink = document.getElementById("applicationsLink");
const settingsLink = document.getElementById("settingsLink");
const aboutLink = document.getElementById("aboutLink");
const detailsModal = document.getElementById("detailsModal");
const closeDetailsBtn = document.getElementById("closeDetailsBtn");

const detailCompany = document.getElementById("detailCompany");
const detailPosition = document.getElementById("detailPosition");
const detailDate = document.getElementById("detailDate");
const detailStatus = document.getElementById("detailStatus");
const detailNotes = document.getElementById("detailNotes");
const dashboardView = document.getElementById("dashboardView");
const applicationsView = document.getElementById("applicationsView");
const settingsView = document.getElementById("settingsView");
const aboutView = document.getElementById("aboutView");


// ======================================
// 2. CREATING AN EMPTY ARRAY
// ======================================


let applications = JSON.parse(localStorage.getItem("applications")) || [];
let editingIndex = -1;


// ======================================
// 3. OPEN THE APPLICATION MODAL
// ======================================

addApplicationBtn.addEventListener("click", function() {

    applicationModal.classList.remove("hidden");

});


// ======================================
// 4. CLOSE THE APPLICATION MODAL
// ======================================

closeModalBtn.addEventListener("click", function() {

    applicationModal.classList.add("hidden");

});


// ======================================
// 5. HANDLE FORM SUBMISSION
// ======================================

applicationForm.addEventListener("submit", function(event) {

    event.preventDefault();


    // Get values from input fields

    const company = document.getElementById("company").value.trim();

    const position = document.getElementById("position").value.trim();

    const appliedDate = document.getElementById("appliedDate").value;

    const notes= applicationNotes.value.trim();

    const status = document.getElementById("status").value;


    // Create an application object

    const application = {

        company: company,

        position: position,

        appliedDate: appliedDate,

        status: status,

        notes: notes



    };


    // Add application object to array

if (editingIndex === -1) {

    applications.push(application);

} else {

    applications[editingIndex] = application;

    editingIndex = -1;

}

displayApplications();
 localStorage.setItem("applications", JSON.stringify(applications));

    // Clear the form

    applicationForm.reset();


    // Close the modal

    applicationModal.classList.add("hidden");

});


// ======================================
// 6. DISPLAY APPLICATIONS IN THE TABLE
// ======================================

function displayApplications(applicationsToDisplay = applications) {

    // Clear existing table rows

    applicationList.innerHTML = "";


    // Loop through every application

    applicationsToDisplay.forEach(function(application) {

        // Create a new table row

        const row = document.createElement("tr");


        // Create company cell

        const companyCell = document.createElement("td");

        companyCell.textContent = application.company;

        companyCell.style.cursor = "pointer";

        companyCell.addEventListener("click", function() {
           showApplicationDetails(application);
        });


        // Create position cell

        const positionCell = document.createElement("td");

        positionCell.textContent = application.position;


        // Create date cell

        const dateCell = document.createElement("td");

        dateCell.textContent = application.appliedDate;


        // Create status cell

       const statusCell = document.createElement("td");

       const statusBadge = document.createElement("span");

       statusBadge.textContent = application.status;

       statusBadge.classList.add("status-badge");

       statusBadge.classList.add(application.status.toLowerCase());

       statusCell.appendChild(statusBadge);


        // Create action cell

        const actionCell = document.createElement("td");

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";

        deleteBtn.classList.add("delete-btn");

        // Create Edit button
        const editBtn = document.createElement("button");

        editBtn.textContent = "Edit";

        editBtn.classList.add("edit-btn");

        actionCell.appendChild(deleteBtn);
        actionCell.appendChild(editBtn);

        editBtn.addEventListener("click", function() {
       
        editingIndex = applications.indexOf(application);

        document.getElementById("company").value = application.company;

        document.getElementById("position").value = application.position;

        document.getElementById("appliedDate").value = application.appliedDate;

        document.getElementById("status").value = application.status;

        applicationNotes.value = application.notes || "";

        applicationModal.classList.remove("hidden");

});

        // Delete application when button is clicked
       deleteBtn.addEventListener("click", function() {

         const index = applications.indexOf(application);

         applications.splice(index, 1);

         localStorage.setItem("applications", JSON.stringify(applications));

          displayApplications();

}); 


        // Add all cells to the row

        row.appendChild(companyCell);

        row.appendChild(positionCell);

        row.appendChild(dateCell);

        row.appendChild(statusCell);

        row.appendChild(actionCell);


        // Add the row to the HTML table

        applicationList.appendChild(row);

    });

        updateStatistics();

    


    // Show or hide empty message

    if (applicationsToDisplay.length === 0) {

        emptyMessage.style.display = "block";

        if(applications.length === 0) {

            emptyMessage.textContent = "No applications yet. Start by adding one!";
        }else{

            emptyMessage.textContent = "No matching applications found. Try another search.";
        }

    } else {

        emptyMessage.style.display = "none";

    }

}

function updateStatistics() {

    // Total applications
    document.getElementById("totalCount").textContent =
        applications.length;


    // Selected applications
    const selected = applications.filter(function(app) {
        return app.status === "Selected";
    });


    // Rejected applications
    const rejected = applications.filter(function(app) {
        return app.status === "Rejected";
    });


    // Applications in progress
    const inProgress = applications.filter(function(app) {
        return app.status === "Applied" ||
               app.status === "Interview";
    });


    // Update dashboard numbers
    document.getElementById("selectedCount").textContent =
        selected.length;

    document.getElementById("rejectedCount").textContent =
        rejected.length;

    document.getElementById("progressCount").textContent =
        inProgress.length;

}


// Display saved applications on page load
displayApplications();
// Search applications


   function filterApplications() {

    const searchText = searchInput.value.toLowerCase();
    const selectedStatus = statusFilter.value;

    const filteredApplications = applications.filter(function(application) {

        const matchesSearch =
            application.company.toLowerCase().includes(searchText) ||
            application.position.toLowerCase().includes(searchText);

        const matchesStatus =
            selectedStatus === "All" ||
            application.status === selectedStatus;

        return matchesSearch && matchesStatus;

    });

    const sortOrder = sortByDate.value;

filteredApplications.sort(function(a, b) {

    if (sortOrder === "newest") {
        return new Date(b.appliedDate) - new Date(a.appliedDate);
    } else {
        return new Date(a.appliedDate) - new Date(b.appliedDate);
    }

});

displayApplications(filteredApplications);

    
} 
searchInput.addEventListener("input", filterApplications);
statusFilter.addEventListener("change", filterApplications);
sortByDate.addEventListener("change", filterApplications);

function showApplicationDetails(application) {

    detailCompany.textContent = application.company;

    detailPosition.textContent = application.position;

    detailDate.textContent = application.appliedDate;

    detailStatus.textContent = application.status;

    detailNotes.textContent = application.notes || "No notes added";

    detailsModal.classList.remove("hidden");

}
closeDetailsBtn.addEventListener("click", function() {

    detailsModal.classList.add("hidden");

});
function showPage(page) {

    dashboardView.classList.add("hidden");
    applicationsView.classList.add("hidden");
    settingsView.classList.add("hidden");
    aboutView.classList.add("hidden");

    page.classList.remove("hidden");

    dashboardLink.classList.remove("active");
    applicationsLink.classList.remove("active");
    settingsLink.classList.remove("active");
    aboutLink.classList.remove("active");

}

dashboardLink.addEventListener("click", function(event) {

    event.preventDefault();

    showPage(dashboardView);

    dashboardLink.classList.add("active");

});


applicationsLink.addEventListener("click", function(event) {

    event.preventDefault();

    showPage(applicationsView);

    applicationsLink.classList.add("active");

});
settingsLink.addEventListener("click", function(event) {

    event.preventDefault();

    showPage(settingsView);

    settingsLink.classList.add("active");

});
aboutLink.addEventListener("click", function(event) {

    event.preventDefault();

    showPage(aboutView);

    aboutLink.classList.add("active");

});

// Export applications as a JSON file

const exportDataBtn = document.getElementById("exportDataBtn");

exportDataBtn.addEventListener("click", function() {

    const data = JSON.stringify(applications, null, 4);

    const blob = new Blob([data], {
        type: "application/json"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "ApplyTrack-Applications.json";

    link.click();

    URL.revokeObjectURL(url);

});

// Clear all applications

const clearDataBtn = document.getElementById("clearDataBtn");

clearDataBtn.addEventListener("click", function() {

    const confirmDelete = confirm(
        "Are you sure you want to delete all applications?"
    );

    if (confirmDelete) {

        applications = [];

        localStorage.setItem(
            "applications",
            JSON.stringify(applications)
        );

        displayApplications();

        alert("All applications have been deleted.");

    }

});

// Import applications from a JSON file

const importDataBtn = document.getElementById("importDataBtn");
const importFile = document.getElementById("importFile");

// Open file selector
importDataBtn.addEventListener("click", function() {

    importFile.click();

});

// Read selected file
importFile.addEventListener("change", function() {

    const file = importFile.files[0];

    if (!file) {
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {

        try {

            const importedApplications = JSON.parse(event.target.result);

            // Check whether the file contains an array
            if (!Array.isArray(importedApplications)) {
                throw new Error("Invalid file format");
            }

            // Validate every application
            const validStatuses = [
                "Applied",
                "Interview",
                "Selected",
                "Rejected"
            ];

            const isValid = importedApplications.every(function(app) {

                return app &&
                    typeof app.company === "string" &&
                    typeof app.position === "string" &&
                    typeof app.appliedDate === "string" &&
                    validStatuses.includes(app.status);

            });

            if (!isValid) {
                throw new Error("Invalid application data");
            }

            // Find applications that are not already saved
            const existingKeys = new Set(
                applications.map(function(app) {
                    return JSON.stringify([
                        app.company.toLowerCase(),
                        app.position.toLowerCase(),
                        app.appliedDate,
                        app.status
                    ]);
                })
            );

            const newApplications = importedApplications.filter(function(app) {

                const key = JSON.stringify([
                    app.company.toLowerCase(),
                    app.position.toLowerCase(),
                    app.appliedDate,
                    app.status
                ]);

                if (existingKeys.has(key)) {
                    return false;
                }

                existingKeys.add(key);

                return true;

            });

            if (newApplications.length === 0) {

                alert("All applications in this backup already exist.");

                return;

            }

            // Add imported applications without replacing existing ones
            applications.push(...newApplications);

            localStorage.setItem(
                "applications",
                JSON.stringify(applications)
            );

            displayApplications();

            alert(
                newApplications.length +
                " applications imported successfully!"
            );

        } catch (error) {

            alert("Unable to import this file. Please select a valid ApplyTrack backup.");

        }

    };

    reader.readAsText(file);

    // Allow selecting the same file again
    importFile.value = "";

});




