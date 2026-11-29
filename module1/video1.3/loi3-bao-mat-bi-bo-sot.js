// Kiểu lỗi #3 - Lỗi bảo mật bị bỏ sót
// Minh họa lỗ hổng SQL Injection (chỉ mang tính demo/giáo dục, không dùng cho mục đích tấn công)

// ❌ SAI: nối chuỗi trực tiếp input của người dùng vào câu truy vấn SQL
function getUserQueryUnsafe(username) {
  const query = `SELECT * FROM users WHERE username = '${username}'`;
  return query;
}

// Nếu người dùng nhập: ' OR '1'='1
console.log(getUserQueryUnsafe("' OR '1'='1"));
// -> SELECT * FROM users WHERE username = '' OR '1'='1'
// Câu lệnh này trả về TOÀN BỘ user trong bảng, bỏ qua điều kiện đăng nhập!

// ✅ ĐÚNG: dùng parameterized query / prepared statement (ví dụ với thư viện mysql2)
// import mysql from "mysql2/promise";
// function getUserQuerySafe(connection, username) {
//   return connection.execute("SELECT * FROM users WHERE username = ?", [username]);
// }
