// 1. Arrow function sử dụng destructuring và giá trị mặc định cho durationMs
const formatResult = ({ name, status, durationMs = 0 }) => {
  return `${status} | ${name} | ${durationMs} ms`;git push -u origin main
};

// 2. Hàm nhận danh sách và callback formatter để duyệt và in từng phần tử
function printAll(list, formatter) {
  for (const item of list) {
    console.log(formatter(item));
  }
}

// 3. Dữ liệu mẫu với 3 kết quả test (phần tử thứ 3 không truyền durationMs)
const results = [
  { name: "Mở trang đăng nhập Admin", status: "PASS", durationMs: 1250 },
  { name: "Đăng nhập sai mật khẩu", status: "FAIL", durationMs: 980 },
  { name: "Mở trang đăng nhập Customer", status: "PASS" },
];

// 4. Thực thi hàm và truyền formatResult dưới dạng callback
printAll(results, formatResult);