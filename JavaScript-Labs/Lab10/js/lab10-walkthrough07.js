/* Exercise 10.7: Cửa sổ xem trước ảnh động di chuyển theo con trỏ chuột */

$(function () {
   // Xóa khung xem trước và bỏ hiệu ứng xám khi rời chuột
   function removePreview() {
      $(this).removeClass("gray");
      $("#preview").remove();
   }

   // Cập nhật vị trí khung xem trước theo tọa độ chuột
   function movePreview(e) {
      $("#preview")
         .css("top", (e.pageY - 10) + "px")
         .css("left", (e.pageX + 30) + "px");
   }

   $('figure img').on('mouseover', function (e) {
      var alt = $(this).attr('alt');
      var src = $(this).attr('src');
      var newsrc = src.replace("small", "medium");

      // Tạo phần tử xem trước chứa ảnh kích thước trung bình và chú thích
      var preview = $('<div id="preview"></div>');
      var image = $('<img src="' + newsrc + '" alt="' + alt + '">');
      var caption = $('<p>' + alt + '</p>');
      preview.append(image);
      preview.append(caption);
      $('body').append(preview);

      $(this).addClass("gray");
      movePreview(e);
      $("#preview").fadeIn(1000);
   });

   $("figure img").on("mouseleave", removePreview);
   $("figure img").on("mousemove", movePreview);
});
