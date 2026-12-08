/* Exercise 8.10: Hàm tạo đối tượng (Constructor Function) đơn hàng */

function order(product, price, quantity) {
   this.product = product;
   this.price = price;
   this.quantity = quantity;

   // Tính thành tiền của đơn hàng
   this.total = function () {
      return this.price * this.quantity;
   };

   // Xuất thông tin chi tiết đơn hàng ra trang
   this.output = function () {
      document.write("<p>Product=" + this.product);
      document.write("<br>Price=" + this.price);
      document.write("<br>Quantity=" + this.quantity);
      document.write("<br>Total=" + this.total());
      document.write("</p>");
   };
}

// Khởi tạo và hiển thị 2 đơn hàng mẫu
var example1 = new order("Self Portrait in a Straw Hat", 15, 2);
var example2 = new order("Untitled #23", 10, 4);

example1.output();
example2.output();
