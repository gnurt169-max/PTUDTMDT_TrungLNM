/* Exercise 8.9: Hàm ẩn danh (Callback) tính thuế và tổng tiền đơn hàng */

var isCanadian = true;

// Tính tiền thuế dựa trên số tiền và hàm trả về thuế suất
function calculateTax(amount, tax) {
   return amount * tax();
}

// Tính tổng tiền sau thuế với hàm ẩn danh xác định thuế suất 5%
function calculateTotal(price, quantity) {
   var amount = price * quantity;
   return amount + calculateTax(amount, function () {
      if (isCanadian) {
         return 0.05;
      } else {
         return 0.0;
      }
   });
}
