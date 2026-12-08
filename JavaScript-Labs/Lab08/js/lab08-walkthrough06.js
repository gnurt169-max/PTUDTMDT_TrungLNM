/* Exercise 8.6: So sánh đối tượng String, ngày giờ (Date) và toán học (Math) */

var stringOne = new String("Test");
var stringTwo = "Test";
var stringThree = "Test";
var stringFour = new String("Test");

// Kiểm tra kiểu dữ liệu của chuỗi đối tượng và chuỗi nguyên thủy
document.write("<br>typeof stringOne=" + typeof stringOne);
document.write("<br>typeof stringThree=" + typeof stringThree);

// So sánh bằng (==) và so sánh chặt (===)
if (stringOne == stringTwo) {
   document.write("<br>stringOne has = value to stringTwo");
}
if (stringOne == stringFour) {
   document.write("<br>stringOne has = value to stringFour");
} else {
   document.write("<br>stringOne does NOT have == value to stringFour (hai đối tượng String riêng biệt)");
}
if (stringOne === stringTwo) {
   document.write("<br>stringOne has = value and = type to stringTwo");
} else {
   document.write("<br>stringOne does NOT have === type to stringTwo");
}
if (stringTwo === stringThree) {
   document.write("<br>stringTwo has = value and = type to stringThree");
}
if (stringTwo === stringFour) {
   document.write("<br>stringTwo has = value and = type to stringFour");
} else {
   document.write("<br>stringTwo does NOT have === type to stringFour");
}

// Hiển thị ngày giờ hiện tại
var dateOne = new Date();
document.write("<p>" + dateOne + "</p>");

// Hiển thị các hằng số và hàm toán học cơ bản
document.write(Math.PI + "<br/>");
document.write(Math.sqrt(4) + "<br/>");
document.write(Math.random() + "<br/>");
