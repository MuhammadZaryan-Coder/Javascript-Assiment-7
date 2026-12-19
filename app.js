// ## 13. Student Result System

// 1. Name
let name = prompt("Enter Student Name");

// 2. Student Class
let studentClassName = prompt("Enter Student Class");

// 3. Three Subjects Marks
let maths = Number(prompt("Enter Maths Marks"));
let english = Number(prompt("Enter English Marks"));
let computer = Number(prompt("Enter Computer Marks"));

// 4. Total Marks
let totalMarks = maths + english + computer;
let maximumMarks = 300;

// 5. Favourite Subject
let favourite = prompt("Enter your Favourite Subject");

// 6. Percentage
let percentage = (totalMarks / maximumMarks) * 100;

// 7. Final Result

let result;

if (
    !Number.isFinite(maths) ||
    !Number.isFinite(english) ||
    !Number.isFinite(computer) ||
    maths < 0 || maths > 100 ||
    english < 0 || english > 100 ||
    computer < 0 || computer > 100
) {
    result = "Invalid Marks!";
}
else if (percentage >= 33) {
    result = "Congratulations! You Passed";
}
else {
    result = "Sorry! You Failed";
}

// 8. Final Student Profile Alert

alert(
    "===== STUDENT RESULT =====\n\n" +
    "Name: " + name + "\n" +
    "Class: " + studentClassName + "\n" +
    "Maths Marks: " + maths + "\n" +
    "English Marks: " + english + "\n" +
    "Computer Marks: " + computer + "\n" +
    "Total Marks: " + totalMarks + "/" + maximumMarks + "\n" +
    "Percentage: " + percentage.toFixed(2) + "%\n" +
    "Favourite Subject: " + favourite + "\n\n" +
    "Final Result: " + result
);
