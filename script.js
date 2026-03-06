//Section-1  -  if / ifElse

// N0.1

let num = 15
if (num > 10){
    console.log("Number is Big");    
}
else{
    console.log("Number is small");
    
}

//Result = Number is Big

//No.2

let age = 20
if (age >= 18){
    console.log("Eligible to vote");
}
else{
    console.log("Your Age is below 18 , So you Uneligible for Vote");
    
}
//Result = Eligible to vote

//No.3

var temperature = 20
if (temperature > 30){
    console.log("Hot");
}
else{
    console.log("Cool");
    
}
//Result = Cool

// No.4

let number = 2
if (number > 0){
    console.log("It is Positive Number.");
}
else{
    console.log("It is Negative Number.");
}
//Result = It is Positive Number.

//No.5

let num2 = prompt("Enter your number:")
if (num2 % 2 == 0){
    console.log("It is Even Number");   
}
else{
    console.log("It is odd Number");
}
//Result = It is Even Number

//Section - 2    -Else If

//No.1

let mark = prompt("Enter your Mark:")
if (mark >= 90){
    console.log("A Grade");    
}else if(mark >= 70){
    console.log("B Grade");
}else if(mark >= 50){
    console.log("C Grade");
}
else{
    console.log("Fail");
}
//Result =  A Grade

//No.2

let hour = 22
if (hour >= 1 && hour <=6){
    console.log("Good Morning");
}
else if(hour >= 7 && hour <=12){
    console.log("Good Aftrenoon");
    
}
else if(hour >= 13 && hour <=19){
    console.log("Evening");
    
}
else{
    console.log("Good Night")
}
//Result = Good Night

//No.3

var num1 = -5;

if (num1 > 0) {
    console.log("Positive");
} else if (num1 < 0) {
    console.log("Negative");
} else {
    console.log("Zero");
}
//Result = Negative

//No.4

var score = 60;

if (score >= 100) {
    console.log("Winner");
} else if (score >= 50) {
    console.log("Good");
} else {
    console.log("Try again");
}
//Result = Good

//No.5

var a = 10;
var b = 25;
var c = 15;
if (a > b && a > c) {
    console.log("A is largest");
} else if (b > a && b > c) {
    console.log("B is largest");
} else {
    console.log("C is largest");
}
//Result = B is largest

//Section - 3   - Switch statement

//.No.1

var day = 5;
switch(day) {
    case 1: console.log("Monday"); break;
    case 2: console.log("Tuesday"); break;
    case 3: console.log("Wednesday"); break;
    case 4: console.log("Thursday"); break;
    case 5: console.log("Friday"); break;
    case 6: console.log("Saturday"); break;
    case 7: console.log("Sunday"); break;
}
//Result = Friday

//No.2

var trafficLight = "Red";
switch(trafficLight) {
    case "Red": console.log("Stop"); break;
    case "Yellow": console.log("Start"); break;
    case "Green": console.log("Go"); break;
}
//Result = Stop

//No.3

var month = 12;
switch(month) {
    case 1,2: console.log("Winter"); break;
    case 3,4,5: console.log("Summer"); break;
    case 6,7,8: console.log("Rainy"); break;
    default: console.log("Autumn");
}
//Result = Autumn

//NO.4

var role = "Admin";
switch(role) {
    case "Admin": console.log("Full Access"); break;
    case "User": console.log("Limited Access"); break;
    case "Guest": console.log("Guest Access"); break;
}
//Result = Full Access

//No.5

var grade = "A";
switch(grade) {
    case "A": console.log("Excellent"); break;
    case "B": console.log("Good"); break;
    case "C": console.log("Average"); break;
    default: console.log("Poor");
}
//Result = Excellent

//Section - 4   -  For Loop

//No.1

for (var a = 1; a <= 10; a++) {
    console.log(a);
}
//Result = 
// 1
// 2
// 3
// 4
// 5
// 6
// 7
// 8
// 9
// 10

//No.2

for (var a = 10; a >= 1; a--) {
    console.log(a);
}
//Result = 
// 10
// 9
// 8
// 7
// 6
// 5
// 4
// 3
// 2
// 1

//No.3

for (var b = 1; b <= 20; b++) {
    if (b % 2 == 0) {
        console.log(b);
    }
}
//Result = 
// 2
// 4
// 6
// 8
// 10
// 12
// 14
// 16
// 18
// 20

//No.4

for (var i = 1; i <= 20; i++) {
    if (i % 2 != 0) {
        console.log(i);
    }
}
//Result = 
// 1
// 3
// 5
// 7
// 9
// 11
// 13
// 15
// 17
// 19


//No.5

for (var i = 1; i <= 10; i++) {
    console.log("5 x " + i + " = " + (5 * i));
}
//Result = 
// 5 x 1 = 5
// 5 x 2 = 10
// 5 x 3 = 15
// 5 x 4 = 20
// 5 x 5 = 25
// 5 x 6 = 30
// 5 x 7 = 35
// 5 x 8 = 40
// 5 x 9 = 45
// 5 x 10 = 50

//Section - 5     -   While Loop

//No.1

var i = 1;
while (i <= 5) {
    console.log(i);
    i++;
}
//Result = 
// 1
// 2
// 3
// 4
// 5

//No.2

var i = 5;
while (i >= 1) {
    console.log(i);
    i--;
}
//Result = 
// 5
// 4
// 3
// 2
// 1

//No.3

var i = 1;
while (i <= 10) {
    if (i % 2 == 0) {
        console.log(i);
    }
    i++;
}
//Result = 
// 2
// 4
// 6
// 8
// 10

//No.4

var i = 1;
var sum = 0;
while (i <= 10) {
    sum = sum + i;
    i++;
}
console.log(sum);

//Result = 55

//No.5

var i = 1;
while (i <= 5) {
    console.log(i * i);
    i++;
}
//Result = 
// 1
// 4
// 9
// 16
// 25


//Section - 6     -  Do While Loop

//No.1

var i = 1;
do {
    console.log(i);
    i++;
} while (i <= 5);

//Result = 
// 1
// 2
// 3
// 4
// 5

//No.2

var i = 5;
do {
    console.log(i);
    i--;
} while (i >= 1);

//Result = 
// 5
// 4
// 3
// 2
// 1

//No.3

var i = 3;
do {
    console.log(i);
    i += 3;
} while (i <= 30);

//Result = 
// 3
// 6
// 9
// 12
// 15
// 18
// 21
// 24
// 27
// 30

//No.4

var i = 1;
do {
    if (i % 4 == 0) {
        console.log(i);
    }
    i++;
} while (i <= 20);

//Result = 
// 4
// 8
// 12
// 16
// 20

//No.5

var i = 1;
do {
    console.log(i);
    i++;
} while (i <= 10);

//Result = 
// 1
// 2
// 3
// 4
// 5
// 6
// 7
// 8
// 9
// 10


//Section - 7     -   For OF

//No.1

var text = "javascript";
for (var ch of text) {
    console.log(ch);
}
//Result = 
// j
// a
// v
// a
// s
// c
// r
// i
// p
// t


//No.2

var fruits = ["apple", "banana", "orange"];
for (var f of fruits) {
    console.log(f);
}
//Result = 
// apple
// banana
// orange

//No.3

var text = "javascript";
var count = 0;
for (var ch of text) {
    count++;
}
console.log(count);

//Result = 10

//No.4

var text = "javascript";
for (var char of text) {
    if (char == "a" || char == "e" || char == "i" || char == "o" || char == "u") {
        console.log(char);
    }
}

//Result = 
// a
// a
// i

//No.5

var numbers = [10, 20, 30];
var sum1 = 0;
for (var n of numbers) {
    sum1 += n;
}
console.log(sum1);

//Result = 60


//Section - 8     -   For IN(OBJECT)

//No.1

var student1 = {
  name: "Naveenkumar",
  age: 22,
  department: "computer science"
};
for (var key in student1) {
  console.log(student1[key]);
}

//Result = 
// Naveenkumar
// 22
// computer science

//No.2

var student2 = {
  name: "Kamal",
  age: 25,
  department: "History"
};
for (var key in student2) {
  console.log(key);
}
//Result = 
// name
// age
// department

//No.3

var student3 = {
  name: "Sathish",
  age: 23,
  department: "Commerce"
};
for (var key in student3) {
  console.log(key + " : " + student3[key]);
}
//Result = 
// name : Sathish
// age : 23
// department : Commerce

//Section - 9     -   Function

//No.1

function addition(a, b) {
  return a + b;
}
var result1 = addition(12, 73);
console.log(result1);

//Result = 85

//No.2

function sqr(num5) {
  return num5 * num5;
}
var result2 = sqr(5);
console.log(result2);

//Result = 25

