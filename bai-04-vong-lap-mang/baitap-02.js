// Thiết lập giới hạn số lần thử tối đa (Kịch bản 1: để là 5; Kịch bản 2: sửa thành 3)
const maxRetries = 5;

let attempt = 0;      // Biến đếm số lần đã thử
let passed = false;   // Cờ đánh dấu trạng thái đã PASS hay chưa

// Vòng lặp tiếp tục chạy khi CHƯA pass VÀ số lần thử VẪN NHỎ HƠN giới hạn tối đa
while (!passed && attempt < maxRetries) {
  attempt++; // Tăng số lần thử lên 1 ở đầu mỗi lượt

  // Giả lập điều kiện: tới lần thứ 4 mới PASS
  if (attempt === 4) {
    passed = true;
    console.log(`Lần ${attempt}: PASS!`);
  } else {
    console.log(`Lần ${attempt}: FAIL, đang thử lại...`);
  }
}

// Kiểm tra kết quả cuối cùng sau khi thoát khỏi vòng lặp while
if (passed) {
  console.log(`=> Kết quả chung cuộc: THÀNH CÔNG sau ${attempt} lần thử.`);
} else {
  console.log(`=> Kết quả chung cuộc: THẤT BẠI sau ${attempt} lần thử (đã chạm giới hạn).`);
}