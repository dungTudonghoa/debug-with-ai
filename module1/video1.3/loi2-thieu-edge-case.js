// Kiểu lỗi #2 - Logic thiếu edge-case

// ❌ SAI: hàm chạy đúng với dữ liệu "đẹp", nhưng không kiểm tra các trường hợp biên
function applyDiscount(orderTotal, discountAmount) {
  return orderTotal - discountAmount;
}

console.log(applyDiscount(500000, 50000));   // 450000 -> đúng
console.log(applyDiscount(45000, 100000));   // -55000 -> SAI: tiền đơn hàng không thể âm
console.log(applyDiscount(-100000, 50000));  // -150000 -> SAI: orderTotal âm là dữ liệu vô lý
console.log(applyDiscount(500000, -50000));  // 550000 -> SAI: discountAmount âm lại làm tăng tiền

// ✅ ĐÚNG: cần xử lý các edge-case: giảm giá vượt tổng tiền, giá trị âm, dữ liệu không hợp lệ
function applyDiscountSafe(orderTotal, discountAmount) {
  if (typeof orderTotal !== "number" || typeof discountAmount !== "number") {
    throw new Error("orderTotal và discountAmount phải là số");
  }
  if (orderTotal < 0 || discountAmount < 0) {
    throw new Error("Giá trị không được âm");
  }

  const result = orderTotal - discountAmount;
  return Math.max(result, 0); // không cho phép kết quả âm
}

console.log(applyDiscountSafe(45000, 100000)); // 0
