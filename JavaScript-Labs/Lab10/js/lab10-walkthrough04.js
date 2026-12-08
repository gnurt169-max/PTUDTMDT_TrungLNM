/* Exercise 10.4: Xâu chuỗi sự kiện (.on) và hủy sự kiện (.off) */

$(function () {
   $(".panel")
      .on("mousemove", function (e) {
         // Hiển thị tọa độ con trỏ chuột theo thời gian thực
         $("#message").html("x=" + e.pageX + " y=" + e.pageY);
      })
      .on("mouseleave", function () {
         $("#message").html("goodbye!");
      })
      .on("click", function () {
         // Nhấp chuột để dừng theo dõi chuyển động chuột
         $("#message").html("stopped move reporting");
         $(".panel").off("mousemove");
      });
});
