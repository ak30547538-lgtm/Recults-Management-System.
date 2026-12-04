
let studentsList = [];

class Student {

    #name;
    #grades;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {

        this.#name = name;

        this.grades = [grade1, grade2, grade3];

        this.attendance = attendance;
    }

    get name() {
        return this.#name;
    }

    get grades() {
        return this.#grades;
    }

    set grades(value) {

        value.forEach(grade => {

            if (
                grade === "" ||
                Number(grade) < 0 ||
                Number(grade) > 100
            ) {
                throw new Error("الدرجات يجب أن تكون من 0 إلى 100");
            }

        });

        this.#grades = value.map(Number);
    }

    get attendance() {
        return this.#attendance;
    }

    set attendance(value) {

        if (
            value === "" ||
            Number(value) < 0 ||
            Number(value) > 100
        ) {
            throw new Error("نسبة الحضور يجب أن تكون من 0 إلى 100");
        }

        this.#attendance = Number(value);
    }

    get average() {

        let total = this.#grades.reduce(
            (sum, grade) => sum + grade,
            0
        );

        return total / 3;
    }

}


// الإمساك بعناصر الصفحة

let studentName = document.getElementById("studentName");

let grade1 = document.getElementById("grade1");

let grade2 = document.getElementById("grade2");

let grade3 = document.getElementById("grade3");

let attendance = document.getElementById("attendance");

let addBtn = document.getElementById("addBtn");

let mercyBtn = document.getElementById("mercyBtn");

let errorMessage = document.getElementById("errorMessage");

let studentsDisplay = document.getElementById("studentsDisplay");

let report = document.getElementById("report");


// إضافة طالب جديد

addBtn.onclick = function() {

    try {

        let student = new Student(
            studentName.value,
            grade1.value,
            grade2.value,
            grade3.value,
            attendance.value
        );

        if (studentName.value.trim() === "") {
            throw new Error("من فضلك أدخل اسم الطالب");
        }

        studentsList.push(student);

        studentsDisplay.innerHTML += `
            <div class="student-item">
                اسم الطالب: ${student.name}
                <br>
                متوسط الدرجات: ${student.average.toFixed(2)}
            </div>
        `;

        studentName.value = "";
        grade1.value = "";
        grade2.value = "";
        grade3.value = "";
        attendance.value = "";

        errorMessage.style.display = "none";

    }

    catch(error) {

        errorMessage.innerHTML = error.message;

        errorMessage.style.display = "block";

    }

};

// تفعيل لجنة الرأفة

mercyBtn.onclick = function() {

    let weakStudents = studentsList.filter(function(student) {
        return student.average >= 40 && student.average <= 49;
    });

    let mercyResults = weakStudents.map(function(student) {
        return {
            name: student.name,
            average: student.average + 5
        };
    });

    let totalAverage = mercyResults.reduce(function(sum, student) {
        return sum + student.average;
    }, 0);

    let finalAverage = 0;

    if (mercyResults.length > 0) {
        finalAverage = totalAverage / mercyResults.length;
    }

    if (mercyResults.length === 0) {

        report.innerHTML = `
            <p>لا يوجد طلاب متعثرون مستحقون للجنة الرأفة.</p>
        `;

    } else {

        let studentsNames = mercyResults.map(function(student) {
            return `<li>${student.name} - المتوسط بعد الرأفة: ${student.average.toFixed(2)}</li>`;
        }).join("");

        report.innerHTML = `
            <p>عدد الطلاب المتعثرين: ${mercyResults.length}</p>
            <p>أسماء الطلاب:</p>
            <ul>${studentsNames}</ul>
            <p>المتوسط العام بعد الرأفة: ${finalAverage.toFixed(2)}</p>
        `;
    }
};