/* Exercise 10.3: Bộ chọn jQuery nâng cao trên biểu mẫu */

$(function () {
   // Tô nền vàng cho mỗi phần tử con thứ 4 trong biểu mẫu
   $('form :nth-child(4n)').css('background-color', 'yellow');

   // Đổi màu chữ đen cho các nhãn có chứa chuỗi "word"
   $('label:contains("word")').css("color", "black");
});
