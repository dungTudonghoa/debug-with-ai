// 1. Cấu trúc chung của một error message
// Loại lỗi (Error type) - Mô tả lỗi (Error message) - Vị trí lỗi (Stack trace)

function getUserName(user) {
  // user đang là undefined -> đọc thuộc tính "name" của nó sẽ gây lỗi
  return user.name; // dòng gây lỗi thực sự
}

function renderProfile(user) {
  return getUserName(user);
}

function main() {
  const user = undefined; // giả lập dữ liệu bị thiếu
  renderProfile(user);
}

main();

// Khi chạy file này, Node sẽ in ra một error message có dạng:
//
// TypeError: Cannot read properties of undefined (reading 'name')
//     at getUserName (1-cau-truc-error-message.js:6:15)
//     at renderProfile (1-cau-truc-error-message.js:10:10)
//     at main (1-cau-truc-error-message.js:15:3)
//
// Đọc từ trên xuống:
// - Loại lỗi: TypeError (sai kiểu dữ liệu / thao tác không hợp lệ)
// - Mô tả lỗi: Cannot read properties of undefined (reading 'name')
//   -> đang cố lấy "name" từ một biến hiện đang undefined
// - Stack trace: lỗi xảy ra tại dòng gọi user.name trong getUserName,
//   được gọi từ renderProfile, được gọi từ main.
//
// Mẹo: dòng ĐẦU TIÊN của stack trace (gần mô tả lỗi nhất) mới là nơi
// lỗi thực sự xảy ra. Các dòng bên dưới chỉ là "đường đi" dẫn tới đó.
