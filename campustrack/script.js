let total = 0;
let present = 0;
let absent = 0;

const attendanceData = [];

// Attendance Function

function markAttendance() {

    const name = document.getElementById("name").value;
    const roll = document.getElementById("roll").value;
    const dept = document.getElementById("dept").value;
    const status = document.getElementById("status").value;

    if (name === "" || roll === "" || dept === "") {
        alert("Please fill all fields");
        return;
    }

    attendanceData.push({
        name,
        roll,
        dept,
        status
    });

    const table = document.getElementById("tableBody");

    const row = table.insertRow();

    row.insertCell(0).innerHTML = name;
    row.insertCell(1).innerHTML = roll;
    row.insertCell(2).innerHTML = dept;

    if (status === "Present") {

        row.insertCell(3).innerHTML =
            "<span class='present'>Present</span>";

        present++;

    } else {

        row.insertCell(3).innerHTML =
            "<span class='absent'>Absent</span>";

        absent++;
    }

    total++;

    updateDashboard();
    updateChart();

    // Clear Inputs
    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
    document.getElementById("dept").value = "";
}

// Dashboard Update

function updateDashboard() {

    document.getElementById("totalStudents").innerText = total;
    document.getElementById("presentStudents").innerText = present;
    document.getElementById("absentStudents").innerText = absent;

    const rate = total > 0
        ? ((present / total) * 100).toFixed(1)
        : 0;

    document.getElementById("attendanceRate").innerText =
        rate + "%";
}

// QR Code Generator

function generateQR() {

    const roll = document.getElementById("roll").value;

    if (roll === "") {
        alert("Enter Roll Number");
        return;
    }

    document.getElementById("qrcode").innerHTML = "";

    QRCode.toCanvas(roll, function (error, canvas) {

        if (error) {
            console.error(error);
            return;
        }

        document.getElementById("qrcode")
            .appendChild(canvas);
    });
}