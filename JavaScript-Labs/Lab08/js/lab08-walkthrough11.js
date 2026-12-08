/* Exercise 8.11: Mảng đối tượng quốc gia và vòng lặp for...in */

// Hàm tạo đối tượng lưu thông tin quốc gia
function Country(name, iso, capital, population) {
   this.name = name;
   this.iso = iso;
   this.capital = capital;
   this.population = population;
}

// Khởi tạo danh sách 5 quốc gia
var countries = [
   new Country("Bahamas", "BS", "Nassau", 301790),
   new Country("Canada", "CA", "Ottawa", 33679000),
   new Country("Germany", "DE", "Berlin", 81802257)
];
countries.push(new Country("Spain", "ES", "Madrid", 46505963));
countries.push(new Country("United Kingdom", "GB", "London", 62348447));

// Duyệt từng quốc gia, hiển thị quốc kỳ và liệt kê toàn bộ thuộc tính
for (var i = 0; i < countries.length; i++) {
   var c = countries[i];
   document.write("<div class='box'>");
   document.write("<img src='flags/" + c.iso + ".png' class='boxImg' alt='" + c.name + " flag'>");
   for (var propertyName in c) {
      document.write("<strong>" + propertyName + ": </strong>");
      document.write(c[propertyName]);
      document.write("<br>");
   }
   document.write("<div style='clear:both;'></div>");
   document.write("</div>");
}
