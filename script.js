
// =====================================
// MEGAMP - BATTERY WARRANTY DASHBOARD
// =====================================


// SAMPLE CLAIM DATA

let claims = [
    { claimNo: "WC-1001", serial: "MB12-240518-0042", model: "MB-12V-100Ah", city: "Mysuru", date: "2026-11-28", status: "New" },
    { claimNo: "WC-1002", serial: "MB24-240519-0043", model: "MB-24V-150Ah", city: "Bengaluru", date: "2026-11-27", status: "Inspection" },
    { claimNo: "WC-1003", serial: "MB12-240520-0044", model: "MB-12V-100Ah", city: "Mandya", date: "2026-11-26", status: "Approved" },
    { claimNo: "WC-1004", serial: "MB48-240521-0045", model: "MB-48V-200Ah", city: "Hassan", date: "2026-11-25", status: "Rejected" },
    { claimNo: "WC-1005", serial: "MB24-240522-0046", model: "MB-24V-150Ah", city: "Tumakuru", date: "2026-11-24", status: "New" },
    { claimNo: "WC-1006", serial: "MB12-240523-0047", model: "MB-12V-100Ah", city: "Chennai", date: "2026-11-23", status: "Inspection" },
    { claimNo: "WC-1007", serial: "MB48-240524-0048", model: "MB-48V-200Ah", city: "Hyderabad", date: "2026-11-22", status: "Approved" },
    { claimNo: "WC-1008", serial: "MB24-240525-0049", model: "MB-24V-150Ah", city: "Pune", date: "2026-11-21", status: "Rejected" },
    { claimNo: "WC-1009", serial: "MB12-240526-0050", model: "MB-12V-100Ah", city: "Mysuru", date: "2026-11-20", status: "New" },
    { claimNo: "WC-1010", serial: "MB48-240527-0051", model: "MB-48V-200Ah", city: "Bengaluru", date: "2026-11-19", status: "Inspection" },
    { claimNo: "WC-1011", serial: "MB24-240528-0052", model: "MB-24V-150Ah", city: "Mangaluru", date: "2026-11-18", status: "Approved" },
    { claimNo: "WC-1012", serial: "MB12-240529-0053", model: "MB-12V-100Ah", city: "Hubballi", date: "2026-11-17", status: "Rejected" },
    { claimNo: "WC-1013", serial: "MB48-240530-0054", model: "MB-48V-200Ah", city: "Belagavi", date: "2026-11-16", status: "New" },
    { claimNo: "WC-1014", serial: "MB24-240531-0055", model: "MB-24V-150Ah", city: "Davangere", date: "2026-11-15", status: "Inspection" },
    { claimNo: "WC-1015", serial: "MB12-240532-0056", model: "MB-12V-100Ah", city: "Udupi", date: "2026-11-14", status: "New" }
];


// GET STATUS COUNTS

function getCounts() {

    let counts = {
        New: 0,
        Inspection: 0,
        Approved: 0,
        Rejected: 0
    };

    for (let i = 0; i < claims.length; i++) {
        counts[claims[i].status]++;
    }

    return counts;
}


// UPDATE ALL SUMMARY INFORMATION

function updateDashboard() {

    let counts = getCounts();

    let total = claims.length;

    // Summary cards

    document.getElementById("totalClaims").textContent = total;
    document.getElementById("newClaims").textContent = counts.New;
    document.getElementById("inspectionClaims").textContent = counts.Inspection;
    document.getElementById("approvedClaims").textContent = counts.Approved;
    document.getElementById("rejectedClaims").textContent = counts.Rejected;

    // Sidebar count

    document.getElementById("sidebarTotal").textContent = total;

    // Chart numbers

    document.getElementById("chartTotal").textContent = total;
    document.getElementById("chartNew").textContent = counts.New;
    document.getElementById("chartInspection").textContent = counts.Inspection;
    document.getElementById("chartApproved").textContent = counts.Approved;
    document.getElementById("chartRejected").textContent = counts.Rejected;

    // Workflow counts

    document.getElementById("workflowNew").textContent =
        counts.New + " claims awaiting action";

    document.getElementById("workflowInspection").textContent =
        counts.Inspection + " claims being reviewed";

    document.getElementById("workflowCompleted").textContent =
        (counts.Approved + counts.Rejected) + " claims completed";

    // Update donut chart

    updateDonutChart(counts, total);
}


// UPDATE DONUT CHART

function updateDonutChart(counts, total) {

    let chart = document.getElementById("donutChart");

    if (total === 0) {
        chart.style.background = "#e9edf4";
        return;
    }

    let newPercent = (counts.New / total) * 100;
    let inspectionPercent = (counts.Inspection / total) * 100;
    let approvedPercent = (counts.Approved / total) * 100;

    let newEnd = newPercent;
    let inspectionEnd = newEnd + inspectionPercent;
    let approvedEnd = inspectionEnd + approvedPercent;

    chart.style.background = `conic-gradient(
        #f4a544 0% ${newEnd}%,
        #5788ed ${newEnd}% ${inspectionEnd}%,
        #17b88a ${inspectionEnd}% ${approvedEnd}%,
        #ec6d75 ${approvedEnd}% 100%
    )`;
}


// DISPLAY CLAIMS IN TABLE

function displayClaims() {

    let table = document.getElementById("claimsTable");

    let searchValue = document.getElementById("searchInput")
        .value.toLowerCase().trim();

    let selectedStatus = document.getElementById("statusFilter").value;

    table.innerHTML = "";

    let visibleCount = 0;

    for (let i = 0; i < claims.length; i++) {

        let claim = claims[i];

        let matchesSearch =
            claim.claimNo.toLowerCase().includes(searchValue) ||
            claim.serial.toLowerCase().includes(searchValue);

        let matchesStatus =
            selectedStatus === "All" ||
            claim.status === selectedStatus;

        if (matchesSearch && matchesStatus) {

            visibleCount++;

            let statusClass = "";

            if (claim.status === "New") {
                statusClass = "status-new";
            } else if (claim.status === "Inspection") {
                statusClass = "status-inspection";
            } else if (claim.status === "Approved") {
                statusClass = "status-approved";
            } else {
                statusClass = "status-rejected";
            }

            let actionHTML = "";

            if (claim.status === "New") {

                actionHTML = `
                    <button class="action-btn inspect-btn"
                    onclick="startInspection(${i})">
                    Start Inspection
                    </button>
                `;

            } else if (claim.status === "Inspection") {

                actionHTML = `
                    <button class="action-btn approve-btn"
                    onclick="approveClaim(${i})">
                    Approve
                    </button>

                    <button class="action-btn reject-btn"
                    onclick="rejectClaim(${i})">
                    Reject
                    </button>
                `;

            } else {

                actionHTML = `<span>Completed</span>`;

            }

            let row = `
                <tr>
                    <td><strong>${claim.claimNo}</strong></td>
                    <td>${claim.serial}</td>
                    <td>${claim.model}</td>
                    <td>${claim.city}</td>
                    <td>${claim.date}</td>
                    <td>
                        <span class="status-badge ${statusClass}">
                            ${claim.status}
                        </span>
                    </td>
                    <td>${actionHTML}</td>
                </tr>
            `;

            table.innerHTML += row;
        }
    }

    // Update table information

    document.getElementById("recordsCount").textContent =
        visibleCount + " RECORDS";

    document.getElementById("tableInfo").textContent =
        "Showing " + visibleCount + " of " + claims.length + " claims";

    // Empty search result

    if (visibleCount === 0) {

        table.innerHTML = `
            <tr>
                <td colspan="7" style="text-align:center; padding:30px;">
                    No matching claims found.
                </td>
            </tr>
        `;
    }
}


// START INSPECTION

function startInspection(index) {

    claims[index].status = "Inspection";

    refreshDashboard();
}


// APPROVE CLAIM

function approveClaim(index) {

    claims[index].status = "Approved";

    refreshDashboard();
}


// REJECT CLAIM

function rejectClaim(index) {

    claims[index].status = "Rejected";

    refreshDashboard();
}


// REFRESH ALL DASHBOARD COMPONENTS

function refreshDashboard() {

    updateDashboard();
    displayClaims();

}


// SEARCH EVENT

document.getElementById("searchInput").addEventListener("input", function() {
    displayClaims();
});


// FILTER EVENT

document.getElementById("statusFilter").addEventListener("change", function() {
    displayClaims();
});


// INITIAL DASHBOARD LOAD

refreshDashboard();
