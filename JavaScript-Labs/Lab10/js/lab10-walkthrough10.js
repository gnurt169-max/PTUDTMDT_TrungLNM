/* Exercise 10.10: Xử lý yêu cầu bất đồng bộ với chuỗi jqXHR (.done / .fail / .always) */

$(function () {
   $('.animLoading').hide();

   $("#consume").click(function () {
      $('.animLoading').show();
      $("div#results ul").empty();

      // Tải dữ liệu JSON cục bộ để chạy ổn định trên HTTPS GitHub Pages
      var url = "data/cities.json";

      $.get(url)
         // Chạy khi tải dữ liệu thành công
         .done(function (data) {
            $.each(data, function (index, value) {
               var li = $('<li/>').html(value.name);
               li.appendTo("div#results ul");
            });
         })
         // Chạy khi xảy ra lỗi kết nối hoặc đọc dữ liệu
         .fail(function (xhr, status, error) {
            alert("failed loading data - status=" + status + " error=" + error);
         })
         // Luôn chạy sau cùng để ẩn biểu tượng đang tải
         .always(function () {
            $('.animLoading').fadeOut("slow");
         });
   });
});
