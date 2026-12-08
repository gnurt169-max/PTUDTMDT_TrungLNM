/* Exercise 8.7: Thao tác mảng và vòng lặp tạo bảng lịch 30 ngày */

var daysOfWeek = new Array("Mon", "Tues", "Wed", "Thur", "Fri");
daysOfWeek.push("Sat");
daysOfWeek.unshift("Sun");

// Tạo hàng tiêu đề các thứ trong tuần (in nghiêng các thứ có từ 4 ký tự trở lên)
document.write('<table border="1">');
document.write("<tr>");
for (var i = 0; i < daysOfWeek.length; i++) {
   var day;
   if (daysOfWeek[i].length < 4) {
      day = daysOfWeek[i];
   } else {
      day = "<em>" + daysOfWeek[i] + "</em>";
   }
   document.write("<th>" + day + "</th>");
}
document.write("</tr>");

// Xuất các ngày từ 1 đến 30 theo từng tuần 7 cột
for (var d = 1; d <= 30; d++) {
   if ((d - 1) % 7 === 0) {
      document.write("<tr>");
   }
   document.write("<td>" + d + "</td>");
   if (d % 7 === 0) {
      document.write("</tr>");
   }
}

// Bổ sung các ô trống cuối hàng để khép kín đường viền bảng
var remainder = 30 % 7;
if (remainder !== 0) {
   for (var pad = remainder; pad < 7; pad++) {
      document.write("<td>&nbsp;</td>");
   }
   document.write("</tr>");
}

document.write("</table>");
