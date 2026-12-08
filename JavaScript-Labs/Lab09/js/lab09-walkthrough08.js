/* Exercise 9.8: Kiểm tra hợp lệ dữ liệu biểu mẫu (Form Validation) */

// Khởi tạo trạng thái ẩn khung báo lỗi và đăng ký sự kiện submit
function init() {
   var errorArea = document.getElementById("errors");
   if (errorArea) {
      errorArea.className = "hidden";
   }
   document.getElementById("sampleForm").addEventListener("submit", checkForEmptyFields);
}

window.addEventListener("load", init);

// Kiểm tra các trường bắt buộc và hiển thị danh sách trường bị bỏ trống
function checkForEmptyFields(e) {
   var errorArea = document.getElementById("errors");
   errorArea.className = "hidden";

   var cssSelector = "input[type=text],input[type=password]";
   var fields = document.querySelectorAll(cssSelector);

   var fieldList = [];
   for (var i = 0; i < fields.length; i++) {
      if (fields[i].value == null || fields[i].value.trim() == "") {
         // Chặn gửi biểu mẫu khi phát hiện ô trống
         e.preventDefault();
         fieldList.push(fields[i]);
      }
   }

   var msg = "The following fields can't be empty: ";
   if (fieldList.length > 0) {
      for (var j = 0; j < fieldList.length; j++) {
         msg += fieldList[j].id + ",";
      }
      errorArea.innerHTML = "<p>" + msg + "</p>";
      errorArea.className = "visible";
   }
}
