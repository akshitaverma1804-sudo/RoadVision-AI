
// Get HTML elements
const imageInput = document.getElementById("imageInput");
const imagePreview = document.getElementById("imagePreview");
const analyzeBtn = document.getElementById("analyzeBtn");
const resultPanel = document.getElementById("resultPanel");

// Image Upload and Preview
imageInput.addEventListener("change", function () {

    const file = this.files[0];

    if (!file) {
        return;
    }

    if (!file.type.startsWith("image/")) {
        alert("Please select a valid image file.");
        this.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function (event) {

        imagePreview.innerHTML = `
            <img src="${event.target.result}"
            alt="Road Image Preview">
        `;

    };

    reader.readAsDataURL(file);

});

// Demo Road Damage Analysis
analyzeBtn.addEventListener("click", function () {

    const file = imageInput.files[0];
    const location = document.getElementById("location").value;
    const roadType = document.getElementById("roadType").value;

    if (!file) {
        alert("Please upload a road image first!");
        return;
    }

    if (file.size > 50 * 1024 * 1024) {
        alert("Image must be smaller than 50 MB.");
        return;
    }

    analyzeBtn.disabled = true;
    analyzeBtn.textContent = "Processing...";

    setTimeout(function () {

        // Sample data only.
        // Actual AI detection requires YOLOv8 backend.

        const damageResults = [
            {
                type: "Pothole",
                score: 0.88,
                priority: "High"
            },
            {
                type: "Longitudinal Crack",
                score: 0.54,
                priority: "Medium"
            },
            {
                type: "Transverse Crack",
                score: 0.24,
                priority: "Low"
            }
        ];

        let tableRows = "";

        damageResults.forEach(function (damage) {

            tableRows += `
                <tr>
                    <td>${damage.type}</td>
                    <td>${damage.score}</td>
                    <td>
                        <span class="${damage.priority.toLowerCase()}">
                            ${damage.priority}
                        </span>
                    </td>
                </tr>
            `;

        });

        resultPanel.innerHTML = `
            <h3>Analysis Completed (Demo)</h3>

            <p><b>Location:</b> ${escapeHTML(location || "Not specified")}</p>

            <p><b>Road Category:</b> ${escapeHTML(roadType)}</p>

            <br>

            <h3>Detected Damage Results</h3>

            <table>
                <thead>
                    <tr>
                        <th>Damage Type</th>
                        <th>Priority Score</th>
                        <th>Priority Level</th>
                    </tr>
                </thead>

                <tbody>
                    ${tableRows}
                </tbody>
            </table>

            <br>

            <p style="color:#d97706;font-size:12px;">
                Note: These are sample results, not actual AI predictions.
            </p>
        `;

        analyzeBtn.disabled = false;
        analyzeBtn.textContent = "Analyze Road Image";

        alert("Demo analysis completed!");

    }, 1200);

});

// Escape user-entered text before displaying it in HTML
function escapeHTML(value) {
    return value.replace(/[&<>"']/g, function (char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}

// Download CSV Report
document.getElementById("downloadReport")
.addEventListener("click", function () {

    const csvData = [
        ["Damage Type", "Priority Score", "Priority"],
        ["Pothole", "0.88", "High"],
        ["Alligator Crack", "0.72", "High"],
        ["Transverse Crack", "0.51", "Medium"],
        ["Longitudinal Crack", "0.24", "Low"]
    ];

    const csvContent = csvData
        .map(row => row.join(","))
        .join("\n");

    const blob = new Blob(
        ["\uFEFF" + csvContent],
        { type: "text/csv;charset=utf-8;" }
    );

    const link = document.createElement("a");

    const url = URL.createObjectURL(blob);

    link.href = url;
    link.download = "Road_Damage_Report.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);

    alert("Report downloaded successfully!");

});

// Sidebar Active Navigation
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.forEach(function (item) {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});
