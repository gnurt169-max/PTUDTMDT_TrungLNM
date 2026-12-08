/* Exercise 8.8: Biến toàn cục, biến cục bộ và hàm sinh khung HTML */

var boxClass = 'movingDiv';

// Tạo chuỗi HTML cho từng hộp div theo số thứ tự truyền vào
function outputBox(num) {
   var box = "<div class='" + boxClass + "' id='div" + num + "'>";
   box += "This is div " + num;
   box += "</div>";
   return box;
}
