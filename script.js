// TASK 1: LOAD DATA FROM LOCALSTORAGE

let students = JSON.parse(localStorage.getItem("students")) || [];


// TASK 2: CALCULATE GRADE

function getGrade(average) {
    if (average >= 80) {
        return "A+";
    } else if (average >= 70) {
        return "A";
    } else if (average >= 60) {
        return "A-";
    } else if (average >= 50) {
        return "B";
    } else if (average >= 40) {
        return "C";
    } else {
        return "F";
    }
}


// TASK 3: SAVE DATA TO LOCALSTORAGE

function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}


// TASK 4: ADD A NEW STUDENT RESULT

function addStudent(event) {
    event.preventDefault();

    let name = document.getElementById("studentName").value.trim();
    let id = document.getElementById("studentId").value.trim();

    let english = document.getElementById("english").value;
    let math = document.getElementById("math").value;
    let computer = document.getElementById("computer").value;

    let message = document.getElementById("message");

    if (name === "" || id === "" || english === "" || math === "" || computer === "") {
        message.textContent = "Please fill in all fields.";
        return;
    }

    english = Number(english);
    math = Number(math);
    computer = Number(computer);

    if (
        !Number.isFinite(english) || english < 0 || english > 100 ||
        !Number.isFinite(math) || math < 0 || math > 100 ||
        !Number.isFinite(computer) || computer < 0 || computer > 100
    ) {
        message.textContent = "Marks must be between 0 and 100.";
        return;
    }

    let existingStudent = students.find(
        student => student.id.toLowerCase() === id.toLowerCase()
    );

    if (existingStudent) {
        message.textContent = "This Student ID already exists.";
        return;
    }

    let marks = [english, math, computer];

    let total = marks.reduce((sum, mark) => sum + mark, 0);
    let average = total / marks.length;
    let grade = getGrade(average);

    let student = {
        name: name,
        id: id,
        marks: marks,
        total: total,
        average: average,
        grade: grade
    };

    students.push(student);

    saveData();

    document.getElementById("resultForm").reset();

    message.textContent = "Student result added successfully!";

    displayStudents();
}


// TASK 5: DISPLAY STUDENT RESULTS

function displayStudents() {
    let table = document.getElementById("resultTable");
    table.innerHTML = "";

    let searchText = document.getElementById("searchInput").value.toLowerCase();
    let selectedGrade = document.getElementById("gradeFilter").value;

    let filteredStudents = students.filter(student => {
        let matchesSearch =
            student.name.toLowerCase().includes(searchText) ||
            student.id.toLowerCase().includes(searchText);

        let matchesGrade =
            selectedGrade === "All" || student.grade === selectedGrade;

        return matchesSearch && matchesGrade;
    });

    filteredStudents.forEach(student => {
        let row = document.createElement("tr");

        let nameCell = document.createElement("td");
        let idCell = document.createElement("td");
        let totalCell = document.createElement("td");
        let averageCell = document.createElement("td");
        let gradeCell = document.createElement("td");
        let actionCell = document.createElement("td");

        nameCell.textContent = student.name;
        idCell.textContent = student.id;
        totalCell.textContent = student.total;
        averageCell.textContent = student.average.toFixed(2);
        gradeCell.textContent = student.grade;

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteStudent(student.id);
        });

        actionCell.appendChild(deleteButton);

        row.appendChild(nameCell);
        row.appendChild(idCell);
        row.appendChild(totalCell);
        row.appendChild(averageCell);
        row.appendChild(gradeCell);
        row.appendChild(actionCell);

        table.appendChild(row);
    });

    let totalMarks = students.reduce((sum, student) => sum + student.total, 0);

    let classAverage = students.length > 0
        ? totalMarks / (students.length * 3)
        : 0;

    document.getElementById("summary").textContent =
        `Total Students: ${students.length} | Class Average: ${classAverage.toFixed(2)}`;
}


// TASK 6: DELETE STUDENT RESULT

function deleteStudent(id) {
    let student = students.find(student => student.id === id);

    if (!student) {
        return;
    }

    let confirmDelete = confirm(`Delete result of ${student.name}?`);

    if (confirmDelete) {
        students = students.filter(student => student.id !== id);

        saveData();
        displayStudents();
    }
}


// TASK 7: EVENT HANDLING

document.getElementById("resultForm").addEventListener("submit", addStudent);

document.getElementById("searchInput").addEventListener("input", displayStudents);

document.getElementById("gradeFilter").addEventListener("change", displayStudents);


// TASK 8: INITIAL DISPLAY

displayStudents();