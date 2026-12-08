/* Exercise 10.5: Tạo và chèn phần tử DOM động bằng jQuery */

$(function () {
   // Tạo phần tử ảnh thu nhỏ và chèn vào ngay trước khối .panel
   var img = $('<img src="images/art/thumbs/13030.jpg" alt="Artwork thumbnail">');
   var panel = $('.panel');
   img.insertBefore(panel);
});
