alert("Welcome to Assignment #07")

//  For Loop Questions
// 1. Print numbers 1–10
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// 2. Even numbers 1–20
for (let i = 2; i <= 20; i += 2) {
  console.log(i);
}

// 3. Multiplication table of 7
for (let i = 1; i <= 10; i++) {
  console.log("7 x " + i + " = " + 7 * i);
}

// 4. Numbers 10–1
for (let i = 10; i >= 1; i--) {
  console.log(i);
}

// 5. Sum of first 50 natural numbers
let sum = 0;
for (let i = 1; i <= 50; i++) {    
  sum += i;
}
console.log("Sum:", sum); // 1275


// WHILE LOOP QUESTIONS
// 6. Numbers 1–5
let i = 1;
while (i <= 5) {
  console.log(i);
  i++;
}

// 7. Odd numbers 1–15
let j = 1;
while (j <= 15) {
  console.log(j);
  j++;
}

// 8. Factorial of 5
let num = 5, fact = 1;
while (num > 0) {
  fact *= num;
  num--;
}
console.log("Factorial:", fact); // 120

// 9. Numbers 20–10
let k = 20;
while (k >= 10) {
  console.log(k);
  k--;
}

// 10. Keep printing numbers until sum > 30
let x = 1, total = 0;
while (total <= 30) {
  console.log(x);
  total += x;
  x++;
}


// DO WHILE LOOP QUESTIONS
// 11. Numbers 1–5
let d1 = 1;
do {
  console.log(d1);
  d1++;
} while (d1 <= 5);

// 12. Multiples of 3 up to 30
let d2 = 3;
do {
  console.log(d2);
  d2 += 3;
} while (d2 <= 30);

// 13. Reverse 15–1
let d3 = 15;
do {
  console.log(d3);
  d3--;
} while (d3 >= 1);

// 14. Numbers until product > 1000
let d4 = 1, product = 1;
do {
  console.log(d4);
  product *= d4;
  d4++;
} while (product <= 1000);

// 15. Numbers 1–10 but skip 5
let d5 = 1;
do {
  if (d5 !== 5) console.log(d5);
  d5++;
} while (d5 <= 10);


// CONDITIONAL STATEMENTS
// 16. Positive, negative, zero
let number = 0;
if (number > 0)
  console.log("Positive");
else if (number < 0)
  console.log("Negative");
else
  console.log("Zero");

// 17. Even or odd
let number1 = 7;
if (number1 % 2 === 0)
  console.log("Even");
else
  console.log("Odd");

// 18. Largest of 3 numbers
let a = 12, b = 25, c = 20;
if (a >= b && a >= c)
  console.log("Largest:", a);
else if (b >= a && b >= c)
  console.log("Largest:", b);
else
  console.log("Largest:", c);

// 19. Leap year check
let year = 2025;
if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
  console.log("Leap year");
} else {
  console.log("Not leap year");
}

// 20. Days of week
let day = 5;
switch (day) {
  case 1: console.log("Monday"); break;
  case 2: console.log("Tuesday"); break;
  case 3: console.log("Wednesday"); break;
  case 4: console.log("Thursday"); break;
  case 5: console.log("Friday"); break;
  case 6: console.log("Saturday"); break;
  case 7: console.log("Sunday"); break;
  default: console.log("Invalid day");
}
