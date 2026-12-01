// Giỏ hàng: sản phẩm thứ 2 ("Bàn phím cơ") bị thiếu quantity
// -> đây chính là nguồn gây lỗi cần tìm bằng breakpoint, không phải console.log
const cart = [
  { name: "Tai nghe", price: 150000, quantity: 1 },
  { name: "Bàn phím cơ", price: 890000, quantity: 1 }, // ❌ thiếu quantity
  { name: "Chuột không dây", price: 250000, quantity: 2 },
];

// Hiển thị danh sách sản phẩm lên trang
function renderCart() {
  const list = document.getElementById("cartList");
  cart.forEach((item) => {
    const li = document.createElement("li");
    if (item.quantity === undefined) li.classList.add("warn");
    li.innerHTML = `<span>${item.name}</span><span class="price">${item.price} x ${item.quantity}</span>`;
    list.appendChild(li);
  });
}

// Ghi chú khuyến mãi cho từng sản phẩm có giá trị cao (> 500,000)
// Hàm này tồn tại để bạn thực hành Step Into / Step Out
function ghiChuKhuyenMai(item) {
  if (item.price > 500000) {
    return `${item.name} đủ điều kiện tích điểm VIP`;
  }
  return null;
}

// Tính tiền cho 1 sản phẩm - ĐÂY LÀ NƠI NÊN ĐẶT BREAKPOINT
function tinhTienMotSanPham(item) {
  const ghiChu = ghiChuKhuyenMai(item); // dùng Step Into ở dòng này
  const lineTotal = item.price * item.quantity; // <- đặt breakpoint tại đây
  return { name: item.name, lineTotal, ghiChu };
}

// Tính tổng cả giỏ hàng - luồng xử lý nghi vấn, đặt breakpoint ở giữa để chia đôi phạm vi
function tinhTongGioHang(cart) {
  let tong = 0;
  const chiTiet = [];

  for (const item of cart) {
    const ketQua = tinhTienMotSanPham(item);
    chiTiet.push(ketQua);
    tong += ketQua.lineTotal;
  }

  return { tong, chiTiet };
}

document.getElementById("calcBtn").addEventListener("click", () => {
  const { tong, chiTiet } = tinhTongGioHang(cart);
  const resultEl = document.getElementById("result");
  resultEl.textContent = `Tổng tiền: ${tong}`; // sẽ ra "NaN" vì thiếu quantity ở "Bàn phím cơ"
  resultEl.classList.toggle("error", Number.isNaN(tong));
  console.log(chiTiet);
});

renderCart();
