/* Exercise 9.1: Truy xuất và cập nhật phần tử DOM cơ bản */

// Truy xuất ô văn bản và tiêu đề theo ID
var msg = document.getElementById("msgArea");
msg.value = "here is some text";
document.getElementById("pageTitle").innerHTML = "Even newer title";

// Đọc nội dung văn bản và thuộc tính lớp của phần tử
msg.value = document.getElementById("first").innerText;
msg.value = "My class is " + msg.getAttribute("class");

// Truy xuất theo tên thẻ (textarea, span)
var elem = document.getElementsByTagName("textarea");
elem[0].value = "selected by tag name";

elem = document.getElementsByTagName("span");
for (var i = 0; i < elem.length; i++) {
   document.getElementById("msgArea").value += "\n" + elem[i].innerText;
}

// Truy xuất theo tên lớp (count-number)
document.getElementById("msgArea").value = "";
var counts = document.getElementsByClassName("count-number");
for (var j = 0; j < counts.length; j++) {
   document.getElementById("msgArea").value += "\n" + counts[j].innerText;
}

// Truy xuất bằng bộ chọn CSS (querySelector & querySelectorAll)
var ps = document.querySelector("#first p");
document.getElementById("msgArea").value = ps.innerHTML;

ps = document.querySelectorAll("#first p");
for (var k = 0; k < ps.length; k++) {
   document.getElementById("msgArea").value += ps[k].innerHTML + "\n";
}

// Ẩn ô văn bản và đổi màu nền khu vực thống kê
document.getElementById("msgArea").setAttribute("class", "hidden");
document.getElementById("features").style.backgroundColor = "green";
