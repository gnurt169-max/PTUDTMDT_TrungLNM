/* Exercise 10.1 & 10.2: Bộ chọn jQuery cơ bản và thay đổi thuộc tính/CSS */

$(function () {
   var msg = $('#msgArea');
   msg.val("here is some new text");

   // Cập nhật tiêu đề và giữ nguyên #msgArea để hiển thị tên lớp CSS
   $('#pageTitle').html("new Title");
   $('#msgArea').val("My class is " + $('#msgArea').attr("class"));

   // Đổi màu nền đồng loạt tất cả nút bấm và màu nền trang
   var buttons = $('button');
   buttons.css('background-color', 'red');

   var temp = $('body');
   temp.css("background-color", "ivory");

   // Gắn thêm lớp CSS 'selected' cho các khối biểu tượng
   $('.center-icons').addClass('selected');
});
