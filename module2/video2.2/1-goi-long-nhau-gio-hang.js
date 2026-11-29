// Ví dụ 3 hàm gọi lồng nhau: checkout -> getCartTotal -> calculateTotal
// Minh họa cách đọc stack trace khi lỗi xảy ra ở tầng sâu nhất (calculateTotal)

// ❌ SAI: nếu sản phẩm thiếu field quantity, item.quantity là undefined
// -> price * undefined = NaN, và NaN "lây lan" ra toàn bộ tổng tiền.
// Đây là lỗi âm thầm: không có exception nào được throw, không có stack trace,
// chương trình vẫn chạy "thành công" nhưng ra kết quả sai.
function calculateTotalSai(items) {
  let total = 0;
  for (const item of items) {
    total += item.price * item.quantity;
  }
  return total;
}

// ✅ ĐÚNG: dùng ?? 0 để mặc định quantity = 0 khi bị thiếu/undefined,
// tránh NaN lan ra toàn bộ phép tính.
function calculateTotal(items) {
  let total = 0;
  for (const item of items) {
    const quantity = item.quantity ?? 0;
    total += item.price * quantity;
  }
  return total;
}

// Tầng 2: nhận giỏ hàng, gọi calculateTotal để tính tổng
function getCartTotal(cart) {
  return calculateTotal(cart);
}

// Tầng 1 (hàm chính): gọi getCartTotal rồi in ra tổng tiền
function checkout(cart) {
  const total = getCartTotal(cart);
  console.log("Tổng tiền giỏ hàng:", total);
  return total;
}

// Dữ liệu mẫu: giỏ hàng gồm 2 sản phẩm
// const myCart = [
//   { name: "Áo thun", price: 150000, quantity: 2 },
//   { name: "Quần jean", price: 350000, quantity: 1 },
// ];

const myCart = [
  { name: "Áo thun", price: 99 },
  { name: "Quần jean", price: 250, quantity: 2 }
]


checkout(myCart);
