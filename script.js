var task = document.getElementById("task");
for (var i = 1; i <= 10; i++) {
    console.log("Seat Number: " + i);
    task.innerHTML += "<p>Seat Number: " + i + "</p>";
}
var task2 = document.getElementById("task2");
for (var i = 2; i <= 20; i += 2) {
    console.log("Even Seat: " + i);
    task2.innerHTML += "<p>Even Seat: " + i + "</p>";
}
var task3 = document.getElementById("task3");
var totalSales = 0;
for (var day = 1; day <= 15; day++) {
    totalSales += day;
}
console.log("Total sales = " + totalSales);
task3.innerHTML = "<p>Total sales = " + totalSales + "</p>";
var task4 = document.getElementById("task4");
var ticket = 1;
while (ticket <= 7) {
    console.log("Ticket Number: " + ticket);
    task4.innerHTML += "<p>Ticket Number: " + ticket + "</p>";
    ticket++;
}
var task5 = document.getElementById("task5");
var count = 8;
while (count >= 1) {
    console.log("Launch in: " + count);
    task5.innerHTML += "<p>Launch in: " + count + "</p>";
    count--;
}
var task6 = document.getElementById("task6");
var num = 1;
do {
    console.log("Welcome! Step: " + num);
    task6.innerHTML += "<p>Welcome! Step: " + num + "</p>";
    num++;
} while (num <= 5);
var task7 = document.getElementById("task7");
var itemsInCart = 10;
// while loop (will not run)
while (itemsInCart < 5) {
    console.log("While Loop: Start Shopping");
    task7.innerHTML += "<p>While Loop: Start Shopping</p>";
}
// do..while loop (runs once)
do {
    console.log("Do..While Loop: Start Shopping");
    task7.innerHTML += "<p>Do..While Loop: Start Shopping</p>";
} while (itemsInCart < 5);
var task8 = document.getElementById("task8");
var userName = "Ali";
var userAge = 22;
var isStudent = true;
console.log(userName, typeof userName);
console.log(userAge, typeof userAge);
console.log(isStudent, typeof isStudent);
task8.innerHTML += "<p>" + userName + " - " + typeof userName + "</p>";
task8.innerHTML += "<p>" + userAge + " - " + typeof userAge + "</p>";
task8.innerHTML += "<p>" + isStudent + " - " + typeof isStudent + "</p>";
var task9 = document.getElementById("task9");
var dbPrice = 10;
var inputPrice = "10";
// == checks value only (Loose Equality) -> true
console.log(dbPrice == inputPrice);
// == checks value AND data type (Strict Equality) -> false
console.log(dbPrice === inputPrice);
task9.innerHTML += "<p>dbPrice == inputPrice: " + (dbPrice == inputPrice) + "</p>";
task9.innerHTML += "<p>dbPrice === inputPrice: " + (dbPrice === inputPrice) + "</p>";
var task10 = document.getElementById("task10");
var userName = prompt("Enter your name:");
var welcomeMessage = `Welcome, ${userName}`;
alert(welcomeMessage);
console.log(welcomeMessage);
task10.innerHTML += "<p>" + welcomeMessage + "</p>";
var task11 = document.getElementById("task11");
var quantityInput = prompt("Enter quantity:");
// Method 1: +value
var qty1 = +quantityInput;
console.log(qty1, typeof qty1);
// Method 2: parseInt()
var qty2 = parseInt(quantityInput);
console.log(qty2, typeof qty2);
// Method 3: Number()
var qty3 = Number(quantityInput);
console.log(qty3, typeof qty3);
task11.innerHTML =+ "<p>+value: " + qty1 + " (" + typeof qty1 + ")</p>";
task11.innerHTML =+ "<p>parseInt(): " + qty2 + " (" + typeof qty2 + ")</p>";
task11.innerHTML =+ "<p>Number(): " + qty3 + " (" + typeof qty3 + ")</p>";
var task12 = document.getElementById("task12");
var a = 10;
var b = 3;
console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);
console.log(a ** b);
task12.innerHTML += "<p>Addition: " + (a + b) + "</p>";
task12.innerHTML += "<p>Subtraction: " + (a - b) + "</p>";
task12.innerHTML += "<p>Multiplication: " + (a * b) + "</p>";
task12.innerHTML += "<p>Division: " + (a / b) + "</p>";
task12.innerHTML += "<p>Modulus: " + (a % b) + "</p>";
task12.innerHTML += "<p>Exponentiation: " + (a ** b) + "</p>";
var task13 = document.getElementById("task13");
var age = 20;
if (age >= 18) {
    console.log("You can enter");
    task13.innerHTML += "<p> You can enter</p>";
} else {
    console.log("Sorry, underage");
    task13.innerHTML += "<Sorry, underage</p>";
}
var task14 = document.getElementById("task14");
var grade = 85;
if (grade >= 90) {
    console.log("A");
    task14.innerHTML += "<p>A</p>";
} else if (grade >= 80) {
    console.log("B");
    task14.innerHTML += "<p>B</p>";
} else if (grade >= 70) {
    console.log("C");
    task14.innerHTML =+ ",p>C</p>";
} else {
    console.log("F");
    task14.innerHTML += "<p>F</p>";
}
var task15 = document.getElementById("task15");
var ageInput = prompt("Enter your age:");
var result = ageInput >= 18 ? "Adult" : "Minor";
console.log(result);
task15.innerHTML += "<p>" + result + "</p>";
var task16 = document.getElementById("task16");
var day = prompt("Enter today`s day:");
var message = "";
switch (day) {
    case "Monday":
        message = "Start of the work week!";
        break;
        case "Friday":
            message = "Almost weekend!";
            break;
            case "Saturday":
                case "Sunday":
                    message = "Weekend";
                    break;
                    default:
                    message = "Regular workday";
}
console.log(message);
task16.innerHTML += "<p>" + message + "</p>";
var task17 = document.getElementById("task17");
var price = +prompt("Enter unit price:");
for (var i = 1; i <=10; i++) {
    var result = i + " x " + price + " = " + (i * price);
    console.log(result);
    task17.innerHTML += "<p>" + result + "</p>";
}
var task18 = document.getElementById("task18");
var fileSize = +prompt("Enter file size:");
if (fileSize > 0) {
    for (var i = 1; i <= fileSize; i++) {
        console.log(i);
        task18.innerHTML += "<p>" + i + "</p>";
    }
} else {
    console.log("Invalid file size");
    task18.innerHTML += "<p>Invalid file size</p>";
}
var task19 = document.getElementById("task19");
var start = +prompt("Enter start order Id:");
var end = +prompt("Enter end order Id:");
for (var i = start; i <= end; i++) {
    var type = (i % 2 === 0) ? "express" : "normal";
    var result = i + " - " + type;
    console.log(result);
    task19.innerHTML += "<p>" + result + "</p>";
}
var task20 = document.getElementById("task20");
var students = ["Student 1: Ahmed", "Student 2: Sara"];
for (var i = 0; i < students.length; i++) {
    var task = students[i];
    console.log(task);
    task20.innerHTML += "<p>" + task + "</p>";
}
var task21 = document.getElementById("task21");
var totalExpenses = 0;
for (var i = 1; i <= 5; i++) {
    var expense = +prompt("Enter expense for day " + i + ":");
    totalExpenses += expense;
}
var averageExpense = totalExpenses / 5;
var totalOutput = "Total Expenses: " + totalExpenses;
var averageOutput = "Average Expense: " + averageExpense;
console.log(totalOutput);
console.log(averageOutput);
task21.innerHTML += "<p>" + totalOutput + "</p>";
task21.innerHTML += "<p>" + averageOutput + "</p>";
var task22 = document.getElementById("task22");
var correctPin = "1234";
var attempts = 0;
var userPin = "";
var isSuccess = false;
while (attempts < 3) {
    userPin = prompt("Enter ATM PIN:");
    attempts++;
    if (userPin === correctPin) {
        isSuccess = true;
    }
}
var resultMessage = "";
if (isSuccess) {
    resultMessage = "Access Granted! Welcome back.";
} else {
    resultMessage = "Access Denied! Account Locked after 3 attempts.";
}
console.log(resultMessage);
task22.innerHTML += "<p>" + resultMessage + "</p>";
var task23 = document.getElementById("task23");
var hasAccount = true;
var isVerified = false;
var message = "";
if (hasAccount && isVerified) {
    message = "Welcome back";
} else if (hasAccount && !isVerified) {
    message = "Please verify you account";
} else {
    message = "Please sign up";
}
console.log(message);
task23.innerHTML += "<p>" + message + "</p>";
var task24 = document.getElementById("task24");
var a = 40;
var b = 50;
var c = +"60";
var d = 30;
var e = 30;
var total = a + b + c + d + e;
console.log("Invoice Total: " + total);
task24.innerHTML += "<p>Invoice Total: " + total + "</p>";
for (var i = 1; i <= 20; i++) {
    var output = "";
    if (i === 20) {
        output = "Too big to print line by line.";
    } else {
        output = i + " line.";
    }
    console.log(output);
    task24.innerHTML += "<p>" + output + "</p>";
}
var task25 = document.getElementById("task25");
var n = +prompt("Enter number (n) for factorial:");
if (isNaN(n) || n < 0) {
    var errorMsg = "Error: Please enter a valid non-negative number.";
    console.log(errorMsg);
    alert(errorMsg);
    task25.innerHTML += "<p>" + errorMsg + "</p>";
} else {
    var factorial = 1;
    for (var i = 1; i <= n; i++) {
        factorial *= i;
    }
    var output = n + "! = " + factorial;
    console.log(output);
    alert(output);
    task25.innerHTML += "<p>" + output + "</p>";
}