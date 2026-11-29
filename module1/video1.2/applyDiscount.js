function applyDiscount(orderTotal, discountAmount) {
  return orderTotal - discountAmount;
}

// Dữ liệu mẫu để test
const orderTotal = 500000;
const discountAmount = 50000;

console.log(applyDiscount(orderTotal, discountAmount)); // 450000
