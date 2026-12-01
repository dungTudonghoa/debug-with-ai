// Bảng mã giảm giá: mỗi mã ứng với 1 số tiền được giảm (đơn vị: đồng)
const DISCOUNT_TABLE = {
  SALE10: 10000,
  SALE50: 50000,
};

// processOrder: tính tổng tiền đơn hàng, có áp dụng mã giảm giá (nếu hợp lệ)
function processOrder(order) {
  const { customerName, items, discountCode } = order;
  console.log("Tên khách hàng:", customerName, "Sản phẩm:", items, "Mã giảm giá:", discountCode);
  // Tính tổng tiền các sản phẩm
  const subtotal = items.reduce((tong, sp) => tong + sp.price * sp.quantity, 0);
  console.log("Tổng tiền trước giảm giá:", subtotal);
  // Nếu mã giảm giá không tồn tại trong bảng, coi như không giảm (giảm = 0)
  const discountAmount = DISCOUNT_TABLE[discountCode];
  console.log("Số tiền được giảm:", discountAmount);

  // Không để tổng cuối bị âm nếu số tiền giảm lớn hơn subtotal
  const total = Math.max(subtotal - discountAmount, 0);

  return {
    customerName,
    subtotal,
    discountCode,
    discountAmount,
    total,
  };
}

// ----- Gọi thử -----
const order = {
  customerName: "hoidanit",
  items: [
    { name: "Tai nghe", price: 150000, quantity: 1 },
    { name: "Cáp sạc", price: 45000, quantity: 2 },
  ],
  discountCode: "SALE100", // ❌ mã này không có trong DISCOUNT_TABLE
};

console.log(processOrder(order));
// -> discountCode "SALE100" không tồn tại trong DISCOUNT_TABLE
// nên discountAmount = 0, total = subtotal (không bị giảm giá)
