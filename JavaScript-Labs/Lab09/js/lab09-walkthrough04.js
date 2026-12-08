/* Exercise 9.4: Xử lý sự kiện click ẩn/hiện mượt mà và rê chuột đổi màu ảnh */

function simpleHandler(event) {
   var content = document.getElementById("content");
   if (btn.innerHTML == "Hide") {
      btn.innerHTML = "Show";
      content.className = "makeItDisappear";
      // Ẩn hoàn toàn sau khi hiệu ứng mờ dần kết thúc (1000ms)
      setTimeout(function () {
         content.style.display = "none";
      }, 1000);
   } else {
      btn.innerHTML = "Hide";
      content.style.display = "block";
      // Khôi phục hiển thị rõ dần sau 500ms
      setTimeout(function () {
         content.className = "makeItNormal";
      }, 500);
   }
}

var btn = document.getElementById("testButton");
btn.addEventListener("click", simpleHandler);

var img = document.getElementById("mainImage");

// Chuyển ảnh sang đen trắng khi rê chuột vào
img.addEventListener("mouseover", function (event) {
   img.className = "makeItGray";
});

// Khôi phục màu gốc khi rời chuột khỏi ảnh
img.addEventListener("mouseout", function (event) {
   img.className = "makeItNormal";
});
