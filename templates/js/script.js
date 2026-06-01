// Select elements
const nameInput = document.getElementById("studentName");
const markInput = document.getElementById("studentMark");
const submitBtn = document.getElementById("submitBtn");
const resultDiv = document.getElementById("result");
const studentList = document.getElementById("studentList");

// Button click
submitBtn.addEventListener("click", function () {

    let name = nameInput.value;
    let mark = parseInt(markInput.value);

    // Validation
    if (name === "" || isNaN(mark)) {
        resultDiv.textContent = "Please enter a name and mark.";
        return;
    }

    if (mark < 0 || mark > 100) {
        resultDiv.textContent = "Mark must be between 0 and 100.";
        return;
    }

    let result = "";
    let grade = "";

    // Grading Scale
    if (mark >= 80) {
        result = "PASS";
        grade = "Distinction";
    }
    else if (mark >= 65) {
        result = "PASS";
        grade = "Merit";
    }
    else if (mark >= 50) {
        result = "PASS";
        grade = "Pass";
    }
    else {
        result = "FAIL";
        grade = "Fail";
    }

    // Display result
    resultDiv.textContent =
        `${name} scored ${mark}% - ${result} (${grade})`;

    // Add to list
    let li = document.createElement("li");
    li.textContent =
        `${name} - ${mark}% - ${result} (${grade})`;

    studentList.appendChild(li);

    // Clear inputs
    nameInput.value = "";
    markInput.value = "";
});