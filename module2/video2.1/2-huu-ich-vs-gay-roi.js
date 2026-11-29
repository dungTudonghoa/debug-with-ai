// 2. Phân biệt error message hữu ích và error message gây rối

// ---- Ví dụ error message HỮU ÍCH ----
// Chỉ rõ đúng 1 nguyên nhân cụ thể, trỏ đúng vào code của bạn.

function tinhTongDonHang(items) {
  return items.reduce((sum, item) => sum + item.price, 0);
}

try {
  // items là null -> lỗi rõ ràng, dễ hiểu, đúng dòng code của mình
  tinhTongDonHang(null);
} catch (err) {
  console.log("---- Error hữu ích ----");
  console.log(err.name);    // TypeError
  console.log(err.message); // Cannot read properties of null (reading 'reduce')
}

// ---- Ví dụ error message GÂY RỐI (bất đồng bộ) ----
// Lỗi thật xảy ra bên trong Promise, nhưng nơi in ra lỗi lại là chỗ khác
// (một "unhandled rejection" chung chung, không rõ nguồn gốc nếu không xử lý cẩn thận).

function goiApiGiaLap() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      reject(new Error("Something went wrong")); // mô tả mơ hồ, chung chung
    }, 10);
  });
}

async function layDuLieu() {
  // Nếu quên try/catch ở đây, lỗi sẽ "trồi" lên thành unhandled rejection
  // và log ra không chỉ rõ được dòng code nào trong app.js là nguyên nhân gốc.
  const data = await goiApiGiaLap();
  return data;
}

layDuLieu().catch((err) => {
  console.log("---- Error gây rối (async) ----");
  console.log(err.message); // "Something went wrong" - không biết vì sao, ở đâu
  // Muốn tìm ra nguyên nhân thật, phải tự thêm log/breakpoint bên trong
  // goiApiGiaLap() vì bản thân message không chỉ đích danh nguyên nhân.
});
