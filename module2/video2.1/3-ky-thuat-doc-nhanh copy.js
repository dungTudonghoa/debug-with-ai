// 3. Kỹ thuật đọc nhanh, tìm đúng thông tin cần
// Thứ tự ưu tiên: (1) Loại lỗi -> (2) Mô tả lỗi -> (3) Dòng code của mình
// trong stack trace -> (4) Đọc code xung quanh dòng đó.

function xuLyDonHang(order) {
  // Bước 1: chuẩn hóa dữ liệu (nguyên nhân gốc thường nằm ở đây)
  const danhSachSanPham = order.items; // nếu order.items bị đặt sai tên field...

  // Bước 2: tính tổng tiền
  const tongTien = danhSachSanPham
    .map((sp) => sp.price * sp.quantity)
    .reduce((a, b) => a + b, 0);

  return tongTien;
}

function docErrorTheoThuTu(fn, input) {
  try {
    return fn(input);
  } catch (err) {
    console.log("Bước 1 - Loại lỗi:", err.constructor.name);
    console.log("Bước 2 - Mô tả lỗi:", err.message);

    // Bước 3: lọc stack trace, chỉ giữ dòng nào trỏ vào file của chính mình
    const stackLines = err.stack.split("\n");
    const dongCuaMinh = stackLines.filter((line) =>
      line.includes(__filename.split(/[\\/]/).pop())
    );
    console.log("Bước 3 - Dòng code trong file của bạn:");
    dongCuaMinh.forEach((line) => console.log("  " + line.trim()));

    console.log(
      "Bước 4 - Mở đúng dòng đó, đọc thêm vài dòng phía trước để tìm nguyên nhân gốc"
    );

  }
}

// Dữ liệu bị đặt sai field: "products" thay vì "items"
const donHangSai = { products: [{ price: 10000, quantity: 2 }] };

docErrorTheoThuTu(xuLyDonHang, donHangSai);

// Mẹo: khi nhờ AI hỗ trợ, hãy dán kèm error message NÀY
// cùng với đoạn code xuLyDonHang() phía trên (khoảng 10-15 dòng),
// thay vì chỉ dán mỗi dòng "Cannot read properties of undefined (reading 'map')".
