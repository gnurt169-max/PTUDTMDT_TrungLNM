/* Exercise 10.8: Chuỗi hoạt ảnh tùy biến nối tiếp (.animate) */

$(function () {
   $("button").click(function () {
      // Thực thi lần lượt 3 hiệu ứng: dịch ngang, trượt xuống mờ dần, giãn chiều cao
      $("#box")
         .animate({
            left: '495px',
            opacity: '1',
            height: '50px'
         })
         .animate({ top: '400px', opacity: '0.2' })
         .animate({ height: '200px' }, 2000);
   });
});
