/* Exercise 9.2: Duyệt nút con (childNodes) và phân biệt nodeType */

var stories = document.getElementById("stories");
for (var i = 0; i < stories.childNodes.length; i++) {
   console.log("child " + i + " =" + stories.childNodes[i] +
               " nodeType=" + stories.childNodes[i].nodeType);
   // Chỉ tô màu nền cho các nút phần tử HTML (nodeType === 1), bỏ qua nút khoảng trắng
   if (stories.childNodes[i].nodeType === 1) {
      stories.childNodes[i].style.backgroundColor = "green";
   }
}
