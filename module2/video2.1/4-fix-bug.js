// 3. Kỹ thuật đọc nhanh, tìm đúng thông tin cần
// Thứ tự ưu tiên: (1) Loại lỗi -> (2) Mô tả lỗi -> (3) Dòng code của mình
// trong stack trace -> (4) Đọc code xung quanh dòng đó.

function xuLyDonHang(order) {
  // Bước 1: chuẩn hóa dữ liệu (nguyên nhân gốc thường nằm ở đây)
  const danhSachSanPham = order.items; // nếu order.items bị đặt sai tên field...

  console.log("Danh sách sản phẩm:", danhSachSanPham);
  // Bước 2: tính tổng tiền
  const tongTien = danhSachSanPham
    .map((sp) => sp.price * sp.quantity)
    .reduce((a, b) => a + b, 0);

  console.log("Tổng tiền:", tongTien);
  return tongTien;
}

function docErrorTheoThuTu(fn, input) {
  try {
    return fn(input);
  } catch (err) {
    console.error("Lỗi:", err);
  }
}

// Dữ liệu bị đặt sai field: "products" thay vì "items"
const donHangSai = { items: [{ price: 10000, quantity: 2 }] };

docErrorTheoThuTu(xuLyDonHang, donHangSai);

// Mẹo: khi nhờ AI hỗ trợ, hãy dán kèm error message NÀY
// cùng với đoạn code xuLyDonHang() phía trên (khoảng 10-15 dòng),
// thay vì chỉ dán mỗi dòng "Cannot read properties of undefined (reading 'map')".
