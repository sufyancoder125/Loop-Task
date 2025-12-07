// -----------------------------
// 1. Print "Hello World" 5 times
// -----------------------------
for (var i = 1; i <= 5; i++) {
  document.write("Hello World<br>");
}

// -----------------------------
// 2. Counting 1 to 10
// -----------------------------
for (var i = 1; i <= 10; i++) {
  document.write(i + "<br>");
}

// -----------------------------
// 3. Multiplication table
// -----------------------------
var table = +prompt("Enter table number:");
var length = +prompt("Enter table length:");

for (var i = 1; i <= length; i++) {
  document.write(table + " x " + i + " = " + (table * i) + "<br>");
}

// -----------------------------
// 4. Print mobile brand array
// -----------------------------
var A = ["Nokia", "Samsung", "Apple", "Sony", "Huawei"];
for (var i = 0; i < A.length; i++) {
  document.write(A[i] + "<br>");
}

// -----------------------------
// 5. Print fruits
// -----------------------------
var fruits = ["apple", "banana", "mango", "orange", "strawberry"];
for (var i = 0; i < fruits.length; i++) {
  document.write(fruits[i] + "<br>");
}

// -----------------------------
// 6. Initialize array of N items
// -----------------------------
var N = +prompt("Enter number of items:");
var items = [];

for (var i = 0; i < N; i++) {
  items[i] = prompt("Enter item " + (i + 1));
}
document.write("Your items: " + items + "<br><br>");

// -----------------------------
// 7. Series
// -----------------------------
document.write("Counting: ");
for (var i = 1; i <= 15; i++) document.write(i + ", ");

document.write("<br>Reverse: ");
for (var i = 10; i >= 1; i--) document.write(i + ", ");

document.write("<br>Even: ");
for (var i = 0; i <= 20; i += 2) document.write(i + ", ");

document.write("<br>Odd: ");
for (var i = 1; i <= 19; i += 2) document.write(i + ", ");

document.write("<br>Series: ");
for (var i = 2; i <= 20; i += 2) document.write(i + "k, ");


// -----------------------------
// 8. Search item in array
// -----------------------------
var itemList = ["cake", "apple pie", "cookie", "chips", "patties"];
var search = prompt("What do you want?").toLowerCase();
var found = false;

for (var i = 0; i < itemList.length; i++) {
  if (itemList[i] === search) {
    found = true;
    break;
  }
}

if (found) {
  alert(search + " is available.");
} else {
  alert("Not available.");
}


// -----------------------------
// 9. Largest number
// -----------------------------
var arr = [24, 53, 78, 91, 12];
var largest = arr[0];

for (var i = 1; i < arr.length; i++) {
  if (arr[i] > largest) largest = arr[i];
}
document.write("Largest: " + largest + "<br>");


// -----------------------------
// 10. Smallest number
// -----------------------------
var smallest = arr[0];
for (var i = 1; i < arr.length; i++) {
  if (arr[i] < smallest) smallest = arr[i];
}
document.write("Smallest: " + smallest + "<br>");


// -----------------------------
// 11. Largest & Smallest
// -----------------------------
document.write("Largest: " + largest + "<br>");
document.write("Smallest: " + smallest + "<br>");


// -----------------------------
// 12. Multiples of 5 (1–100)
// -----------------------------
for (var i = 5; i <= 100; i += 5) {
  document.write(i + ", ");
}


// -----------------------------
// 13. HTML Table
// -----------------------------
var students = ["Ali", "Sami", "Taha", "Inam"];
var scores = [58, 73, 89, 90];

document.write("<table border='1' cellpadding='10'>");
document.write("<tr><th>Name</th><th>Score</th></tr>");

for (var i = 0; i < students.length; i++) {
  document.write("<tr><td>" + students[i] + "</td><td>" + scores[i] + "</td></tr>");
}

document.write("</table>");


// -----------------------------
// 14. Print until stop value
// -----------------------------
var scores2 = [12, 45, 3, 22, 34, 50];
var stop = +prompt("Enter stop value:");

for (var i = 0; i < scores2.length; i++) {
  document.write(scores2[i] + "<br>");
  if (scores2[i] === stop) break;
}


// -----------------------------
// 15. Multidimensional array print
// -----------------------------
var B = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];

for (var i = 0; i < B.length; i++) {
  for (var j = 0; j < B[i].length; j++) {
    document.write(B[i][j] + "<br>");
  }
}


// -----------------------------
// 16. Decrease by 0.5 until positive
// -----------------------------
var num = +prompt("Enter a number:");

for (var i = num; i > 0; i -= 0.5) {
  document.write(i + "<br>");
}


// -----------------------------
// 17. Even/Odd Reporter
// -----------------------------
for (var i = 0; i <= 20; i++) {
  if (i % 2 === 0) {
    document.write(i + " is even<br>");
  } else {
    document.write(i + " is odd<br>");
  }
}


// -----------------------------
// 18. Product of odd integers (1–7)
// -----------------------------
var product = 1;
for (var i = 1; i <= 7; i += 2) {
  product *= i;
}
document.write("Product of odd integers: " + product + "<br>");


// -----------------------------
// 19. Wedge of stars
// -----------------------------
var starCount = +prompt("Enter stars (e.g., 7):");

for (var i = starCount; i >= 1; i--) {
  var line = "";
  for (var j = 1; j <= i; j++) {
    line += "*";
  }
  document.write(line + "<br>");
}


// -----------------------------
// 20 (a). Rectangle pattern
// -----------------------------
var lines = +prompt("Enter number of lines:");
for (var i = 1; i <= lines; i++) {
  document.write("*****<br>");
}

// -----------------------------
// 20 (b). Triangle growing
// -----------------------------
for (var i = 1; i <= lines; i++) {
  var row = "";
  for (var j = 1; j <= i; j++) row += "*";
  document.write(row + "<br>");
}

// -----------------------------
// 20 (c). Triangle shrinking
// -----------------------------
for (var i = lines; i >= 1; i--) {
  var row2 = "";
  for (var j = 1; j <= i; j++) row2 += "*";
  document.write(row2 + "<br>");
}
