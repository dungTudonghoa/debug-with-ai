// Kiểu lỗi #1 - Hallucination: AI "tưởng tượng" ra API/hàm không tồn tại

const numbers = [10, 20, 30, 40];

// ❌ SAI: Array.prototype không có hàm sum() có sẵn trong JavaScript.
// Đây là lỗi hallucination điển hình: AI nhầm lẫn với hàm sum() của Python/Lodash
// rồi tự "bịa" ra là JavaScript cũng có sẵn.
const total = numbers.sum();

console.log("Tổng:", total);

// ✅ ĐÚNG: phải dùng reduce() hoặc tự viết hàm sum
// const total = numbers.reduce((acc, n) => acc + n, 0);
