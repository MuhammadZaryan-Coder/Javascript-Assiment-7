
// ## 1. Alerts – Welcome Message

alert('Welcome TO Our School Website');
alert('Have a Nice Day');


// ## 2. Variables for Strings – Student Information

let studentName = prompt("Enter your Name");
let fatherName = prompt("Enter your Father Name");
let studentClass = prompt("Enter which class you study");
let schoolName = prompt("Enter your School Name");

document.write("<h2>Student Information</h2>");
document.write("Student Name: " + studentName + "<br>");
document.write("Father Name: " + fatherName + "<br>");
document.write("Class: " + studentClass + "<br>");
document.write("School Name: " + schoolName + "<br>");


// ## 3. Variables for Numbers – Student Marks

let math = Number(prompt("Enter your Maths Marks"));
let English = Number(prompt("Enter your English Marks"));
let Science = Number(prompt("Enter your Science Marks"));
let Computer = Number(prompt("Enter your Computer Marks"));

let total = math + English + Science + Computer;
let studentPercentage = (total / 400) * 100;

console.log(`Your Total Marks are ${total}`);
console.log(`Your Percentage is ${studentPercentage}%`);


// ## 4. Variable Names – Legal and Illegal

// Legal Variable Names
// studentName
// myAge
// schoolName
// total_marks
// $price

// Illegal Variable Names
// 123marks
// class-room


// ## 5. Math Expressions – Shopping Calculation

let Choice_Option = prompt(
    "Choose an Option:\n1. Have you bought only one item?\n2. Have you bought more than one item?"
);

if (Choice_Option === "1") {

    let number1 = Number(prompt("Enter your shopping bill price"));

    console.log(`Your Total Bill Price is ${number1} Rupees`);

}
else if (Choice_Option === "2") {

    let section = Number(prompt("How many items are you buying?"));

    let totalPrice = 0;

    for (let i = 1; i <= section; i++) {

        let price = Number(prompt(`Enter price of item ${i}`));

        totalPrice += price;
    }

    console.log(`Your Total Shopping Price is ${totalPrice} Rupees`);

}
else {

    alert("Invalid Choice!");

}


// ## 6. Variables for Strings – Favourite Things

let favouriteColor = prompt("Enter your Favourite Color");
let favouriteFood = prompt("Enter your Favourite Food");
let favouriteGame = prompt("Enter your Favourite Game");
let favouriteSport = prompt("Enter your Favourite Sport");
let favouriteSubject = prompt("Enter your Favourite Subject");

document.write("<h2>My Favourite Things</h2>");
document.write("My Favourite Color is " + favouriteColor + "<br>");
document.write("My Favourite Food is " + favouriteFood + "<br>");
document.write("My Favourite Game is " + favouriteGame + "<br>");
document.write("My Favourite Sport is " + favouriteSport + "<br>");
document.write("My Favourite Subject is " + favouriteSubject + "<br>");


// ## 7. Math Expressions – Grocery Shopping

let bread = 150;
let eggs = 250;
let milk = 200;

let totalAmount = bread + eggs + milk;

console.log("Bread Price: " + bread + " Rupees");
console.log("Eggs Price: " + eggs + " Rupees");
console.log("Milk Price: " + milk + " Rupees");
console.log("Total Grocery Bill: " + totalAmount + " Rupees");


// ## 8. Variables for Numbers – Birthday

let balloons = 13;
let totalGuests = 15;

let balloonsPerGuest = balloons / totalGuests;

console.log("Total Balloons: " + balloons);
console.log("Total Guests: " + totalGuests);
console.log("Balloons Per Guest: " + balloonsPerGuest);


// ## 9. Alerts – School Announcement

alert("Welcome to Our School!");
alert("Dear Students! Tomorrow is a Holiday.");
alert("Get Ready for the School Trip!");
alert("Sports Day Announcement: Participate and Enjoy!");


// ## 10. Variable Names – Shopping Store

// Legal Variable Names
// productName
// totalAmount
// itemPrice
// shopName
// myproduct

// Illegal Variable Names
// product-price
// 2items


// ## 11. Math Expressions – Rectangle Area

let length = 10;
let width = 5;

let rectangleArea = length * width;

console.log("Rectangle Length: " + length + " cm");
console.log("Rectangle Width: " + width + " cm");
console.log("Rectangle Area: " + rectangleArea + " cm²");


// ## 12. Concatenating Text Strings – Birthday Wish

let friendName = prompt("Enter your Friend Name");

let birthdayMessage = "Happy Birthday " + friendName +
    "! May your life be full of happiness, success and joy.";

console.log(birthdayMessage);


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
