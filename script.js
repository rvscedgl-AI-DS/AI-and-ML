function saveToGoogleSheet(name, score, total, level, percentage) {

    const url = "https://script.google.com/macros/s/AKfycbzilUkG7KQamiygZ5HtHDo_l-oxhLOzLDU3nBJwgHj7yPdorPbjbibf9pjyzYp_PKxp/exec";

    const data = {
        name: name,
        score: score,
        total: total,
        level: level,
        percentage: percentage.toFixed(2),
        date: new Date().toLocaleString()
    };

    fetch(url, {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
            "Content-Type": "application/json"
        }
    })
    .then(response => response.json())
    .then(result => console.log("Saved:", result))
    .catch(error => console.error("Error:", error));
}

function generateCertificate() {

    const name = document.getElementById("learnerName").value;

    if (name === "") {
        alert("Please enter learner name");
        return;
    }

    let score = 0;
    for (let i = 1; i <= 10; i++) {
        score += getAnswer("q" + i);
    }

    const total = 10;
    const percentage = (score / total) * 100;

    let level = "Needs Improvement";
    if (score >= 7) level = "Conceptually Well-Versed";
    else if (score >= 5) level = "Basic Understanding";

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Certificate of Concept Understanding - CS3491 AI and ML", 35, 30);

    doc.setFontSize(12);
    doc.text("This is to certify that", 35, 50);

    doc.setFontSize(15);
    doc.text(name, 35, 60);

    doc.setFontSize(12);
    doc.text(
        "has successfully completed the assessment on",
        35,
        75
    );

    doc.setFontSize(13);
    doc.text("Understanding Artificial Intelligence & AI Applications", 35, 85);

    doc.setFontSize(12);
    doc.text(`Score: ${score} / ${total} (${percentage.toFixed(2)}%)`, 35, 105);

    doc.text(`Assessment Level: ${level}`, 35, 120);

    doc.text(
        "Based on the assessment, the learner demonstrates an\nunderstanding of fundamental AI concepts and applications.",
        35,
        140
    );

    doc.text("Date: " + new Date().toLocaleDateString(), 35, 165);
    doc.text("Authorized Signature", 35, 185);
	saveToGoogleSheet(name, score, total, level, percentage);
    doc.save(`${name}_AI_Certificate.pdf`);
}

function getAnswer(questionName) {
    const options = document.getElementsByName(questionName);
    for (let opt of options) {
        if (opt.checked) {
            return parseInt(opt.value);
        }
    }
    return 0;
}
