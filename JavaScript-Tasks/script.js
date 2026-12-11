
// ==========================================
// 1. JAVASCRIPT INTRODUCTION AND TOKENS
// ==========================================

// Identifier: studentName
// Keyword: let
// Literal: "Nandu"
// Operator: =
// Separator: ; , ( ) { }

// This is a single-line comment

/*
   This is a
   multi-line comment
*/

console.log("===== JAVASCRIPT TOKENS =====");

let studentName = "Nandhu";
let studentAge = 21;
let marks = 85 + 10;

console.log("Student Name:", studentName);
console.log("Student Age:", studentAge);
console.log("Total Marks:", marks);


// ==========================================
// 2. VARIABLES: VAR, LET AND CONST
// ==========================================

console.log("===== VARIABLES =====");

// VAR
var college = "SRGEC";
var college = "Engineering College"; // Redeclaration allowed
college = "SRGEC"; // Reassignment allowed

console.log("Var:", college);

// LET
let branch = "CSE";
branch = "AI&ML"; // Reassignment allowed

console.log("Let:", branch);

// LET redeclaration is not allowed in the same scope.
// Example: let branch = "ECE"; // SyntaxError

// CONST
const rollNumber = "23481A05H3";

// Reassignment and redeclaration are not allowed.
// Example: rollNumber = "23CS102"; // TypeError

console.log("Const:", rollNumber);


// ==========================================
// 3. HOISTING
// ==========================================

console.log("===== HOISTING =====");

// VAR HOISTING
console.log("Var before declaration:", studentMarks);
var studentMarks = 90;

// LET HOISTING
try {
    console.log(letExample);
} catch (error) {
    console.log("Let:", error.name);
}
let letExample = 80;

// CONST HOISTING
try {
    console.log(constExample);
} catch (error) {
    console.log("Const:", error.name);
}
const constExample = 95;


// ==========================================
// 4. JAVASCRIPT DATA TYPES
// ==========================================

console.log("===== DATA TYPES =====");

let numberValue = 100;
let stringValue = "JavaScript";
let booleanValue = true;
let undefinedValue;
let nullValue = null;
let bigIntValue = 12345678901234567890n;
let symbolValue = Symbol("studentID");

let objectValue = {
    name: "Nandhu odugu",
    age: 21,
    branch: "CSE"
};

console.log("Number:", typeof numberValue);
console.log("String:", typeof stringValue);
console.log("Boolean:", typeof booleanValue);
console.log("Undefined:", typeof undefinedValue);
console.log("Null:", typeof nullValue);
console.log("BigInt:", typeof bigIntValue);
console.log("Symbol:", typeof symbolValue);
console.log("Object:", typeof objectValue);

// Note: typeof null returns "object" in JavaScript.


// ==========================================
// 5. ARRAY BUILT-IN FUNCTIONS
// ==========================================

console.log("===== ARRAY METHODS =====");

let students = [
    "Nandhu",
    "Amruta",
    "Bhanu",
    "Sai",
    "Arjun",
    "Rahul",
    "Kiran",
    "Vamsi",
    "Teja",
    "Prasad"
];

console.log("Original Array:", students);


// 1. push() - Adds an element at the end

students.push("Charan");
console.log("After push:", students);


// 2. pop() - Removes the last element

students.pop();
console.log("After pop:", students);


// 3. shift() - Removes the first element

students.shift();
console.log("After shift:", students);


// 4. unshift() - Adds an element at the beginning

students.unshift("Nandu");
console.log("After unshift:", students);


// 5. slice() - Returns selected elements
// Original array will not change

let selectedStudents = students.slice(0, 3);

console.log("Slice result:", selectedStudents);
console.log("Original after slice:", students);


// 6. splice() - Adds or removes elements
// Changes original array

students.splice(2, 1, "Mahesh");

console.log("After splice:", students);


// 7. indexOf() - Finds element position

console.log("Index of Ravi:", students.indexOf("Ravi"));


// 8. includes() - Checks whether element exists

console.log("Includes Arjun:", students.includes("Arjun"));


// 9. join() - Converts array into string

console.log("Join:", students.join(", "));


// 10. concat() - Combines two arrays

let newStudents = ["Suresh", "Manoj"];

let allStudents = students.concat(newStudents);

console.log("Concat:", allStudents);


// 11. reverse() - Reverses array order

let reversedStudents = [...students].reverse();

console.log("Reverse:", reversedStudents);


// 12. sort() - Sorts array alphabetically

let sortedStudents = [...students].sort();

console.log("Sort:", sortedStudents);


// 13. forEach() - Executes function for each element

console.log("ForEach:");

students.forEach(function(name) {
    console.log(name);
});


// 14. map() - Creates a new array

let studentNames = students.map(function(name) {
    return name.toUpperCase();
});

console.log("Map:", studentNames);


// 15. filter() - Filters array elements

let filteredStudents = students.filter(function(name) {
    return name.length > 4;
});

console.log("Filter:", filteredStudents);


// 16. find() - Finds the first matching element

let foundStudent = students.find(function(name) {
    return name.startsWith("S");
});

console.log("Find:", foundStudent);


// ==========================================
// 6. STUDENT INFORMATION MANAGEMENT
// ==========================================

console.log("===== STUDENT INFORMATION =====");

let student = {
    name: "Nandu",
    roll: "23CS101",
    branch: "CSE",
    college: "SRGEC",
    cgpa: 8.2
};

console.log("Student Object:", student);


// Display student details on webpage

document.getElementById("studentName").textContent = student.name;
document.getElementById("rollNumber").textContent = student.roll;
document.getElementById("branch").textContent = student.branch;
document.getElementById("college").textContent = student.college;
document.getElementById("cgpa").textContent = student.cgpa;


// ==========================================
// 7. ADD STUDENTS USING FORM
// ==========================================

let registeredStudents = [
    "Nandu",
    "Ravi",
    "Krishna"
];

function displayStudents() {

    let list = document.getElementById("studentList");

    list.innerHTML = "";

    registeredStudents.forEach(function(name) {

        let item = document.createElement("li");

        item.textContent = name;

        list.appendChild(item);

    });

}

displayStudents();


document.getElementById("studentForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let roll = document.getElementById("roll").value.trim();
    let course = document.getElementById("course").value;

    if (name === "" || roll === "") {
        alert("Please enter all required details.");
        return;
    }

    registeredStudents.push(name);

    displayStudents();

    console.log("New Student Added:");
    console.log("Name:", name);
    console.log("Roll:", roll);
    console.log("Branch:", course);

    alert("Student registered successfully!");

    document.getElementById("studentForm").reset();

});


// ==========================================
// 8. DISPLAY ARRAY OPERATIONS ON WEBPAGE
// ==========================================

function showArrayOperations() {

    let names = ["Nandhu", "Amruta", "Bhanu", "Sai"];

    let output = "";

    output += "Original Array: " + names.join(", ") + "\n";

    names.push("Arjun");
    output += "After Push: " + names.join(", ") + "\n";

    names.pop();
    output += "After Pop: " + names.join(", ") + "\n";

    names.unshift("Vamsi");
    output += "After Unshift: " + names.join(", ") + "\n";

    names.shift();
    output += "After Shift: " + names.join(", ") + "\n";

    output += "Slice: " + names.slice(0, 2).join(", ") + "\n";

    names.splice(1, 1, "Mahesh");
    output += "After Splice: " + names.join(", ") + "\n";

    output += "Index Of Sai: " + names.indexOf("Sai") + "\n";

    output += "Includes Ravi: " + names.includes("Ravi") + "\n";

    output += "Join: " + names.join(" - ") + "\n";

    output += "Concat: " + names.concat(["Teja"]).join(", ") + "\n";

    output += "Reverse: " + [...names].reverse().join(", ") + "\n";

    output += "Sort: " + [...names].sort().join(", ") + "\n";

    output += "Map: " + names.map(name => name.toUpperCase()).join(", ") + "\n";

    output += "Filter: " + names.filter(name => name.length > 4).join(", ") + "\n";

    output += "Find: " + names.find(name => name.startsWith("S")) + "\n";

    document.getElementById("output").textContent = output;

}
