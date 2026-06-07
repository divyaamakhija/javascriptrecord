const students = [

{
    name:"Divyaa Makhija",
    marks:95,
    class:"ECS-A",
    address:"Thane"
},

{
    name:"Aarav Sharma",
    marks:89,
    class:"ECS-A",
    address:"Mumbai"
},

{
    name:"Priya Patel",
    marks:78,
    class:"ECS-B",
    address:"Pune"
},

{
    name:"Rohan Gupta",
    marks:92,
    class:"ECS-C",
    address:"Navi Mumbai"
},

{
    name:"Sneha Mehta",
    marks:85,
    class:"ECS-A",
    address:"Thane"
},

{
    name:"Kabir Singh",
    marks:98,
    class:"ECS-B",
    address:"Delhi"
},

{
    name:"Ananya Verma",
    marks:88,
    class:"ECS-C",
    address:"Bangalore"
},

{
    name:"Yash Jain",
    marks:81,
    class:"ECS-A",
    address:"Mumbai"
}

];

const container =
document.getElementById("studentContainer");

const searchBox =
document.getElementById("searchBox");

function calculateStats(){

    document.getElementById("totalStudents")
    .textContent = students.length;

    let totalMarks = students.reduce(
        (sum, student) => sum + student.marks,
        0
    );

    let avg =
    (totalMarks / students.length).toFixed(1);

    document.getElementById("averageMarks")
    .textContent = avg;

    let topper =
    students.reduce(
        (top, student) =>
        student.marks > top.marks
        ? student
        : top
    );

    document.getElementById("topperName")
    .textContent = topper.name;
}

function renderStudents(studentArray){

    if(studentArray.length === 0){

        container.innerHTML = `
        <div class="no-result">
            ❌ No Student Found
        </div>
        `;

        return;
    }

    container.innerHTML =
    studentArray.map(student =>

    `
    <div class="student-card">

        <div class="student-name">
            ${student.name}
        </div>

        <div class="info">
            <span class="label">📚 Class:</span>
            ${student.class}
        </div>

        <div class="info">
            <span class="label">📝 Marks:</span>
            ${student.marks}
        </div>

        <div class="info">
            <span class="label">📍 Address:</span>
            ${student.address}
        </div>

        <div class="grade">
            Grade ${
                student.marks >= 90 ? "A+" :
                student.marks >= 80 ? "A" :
                student.marks >= 70 ? "B" :
                "C"
            }
        </div>

    </div>
    `

    ).join("");
}

searchBox.addEventListener("keyup", () => {

    const searchText =
    searchBox.value.toLowerCase();

    const filteredStudents =
    students.filter(student =>

        student.name
        .toLowerCase()
        .includes(searchText)

    );

    renderStudents(filteredStudents);

});

calculateStats();
renderStudents(students);