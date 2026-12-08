/* Exercise 9.3: Tạo phần tử động và xóa nút khỏi cây DOM */

// Tạo đoạn văn bản mới và chèn vào cuối khối #first
var first = document.getElementById("first");
var text = document.createTextNode("this is programmatically created");
var p = document.createElement("p");
p.appendChild(text);
first.appendChild(p);

// Xóa mục #deleteThisOne khỏi danh sách biểu tượng
var icons = document.getElementById("iconList");
icons.removeChild(document.getElementById("deleteThisOne"));
