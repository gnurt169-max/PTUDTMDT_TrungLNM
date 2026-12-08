/* Exercise 9.5 & 9.6: Chờ sự kiện tải trang (load) và theo dõi e.target */

var boxClass = 'movingDiv';

// Tạo chuỗi HTML cho từng hộp div
function outputBox(num) {
   var box = "<div class='" + boxClass + "' id='div" + num + "'>";
   box += "This is div " + num;
   box += "</div>";
   return box;
}

// Chỉ gắn sự kiện sau khi toàn bộ DOM đã tải xong
window.addEventListener("load", function () {
   var divs = document.querySelectorAll(".movingDiv");
   for (var i = 0; i < divs.length; i++) {
      divs[i].addEventListener("mouseover", function (e) {
         alert("triggered by " + e.target.id);
      });
   }
});
