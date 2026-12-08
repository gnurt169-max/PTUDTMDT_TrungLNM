/* Exercise 10.9: Tải danh sách thành phố từ JSON bằng $.get() và $.each() */

$(function () {
   $("#consume").click(function () {
      // Tải dữ liệu JSON cục bộ để chạy ổn định trên HTTPS GitHub Pages
      var url = "data/cities.json";
      $("#results").html("<ul></ul>");

      $.get(url, function (data, status) {
         if (status === "success") {
            $.each(data, function (index, value) {
               var li = $('<li/>').html(value.name);
               li.appendTo("div#results ul");
            });
         }
      });
   });
});
