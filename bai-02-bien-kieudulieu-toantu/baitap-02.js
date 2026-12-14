// Khai báo 3 chuỗi đầu vào theo đề bài
const strUSD = ' $2,400.00 ';
const strVND = '3.600.000 ₫';
const strEntries = 'Showing 1 to 25 of 137 entries';

// 1. Xử lý chuỗi tiền USD: ' $2,400.00 ' -> 2400
// Bước 1: Xóa khoảng trắng hai đầu (.trim())
// Bước 2: Xóa ký hiệu '$' và dấu phẩy ',' bằng Regex
// Bước 3: Ép kiểu sang số thực bằng Number()
const numUSD = Number(strUSD.trim().replace(/[$,]/g, ''));
console.log('Kết quả USD:', numUSD, '| Kiểu dữ liệu:', typeof numUSD);

// 2. Xử lý chuỗi tiền VND: '3.600.000 ₫' -> 3600000
// Lưu ý: Dấu chấm '.' trong tiền Việt là dấu phân cách hàng nghìn, không phải dấu thập phân
// Xóa tất cả ký tự KHÔNG PHẢI là số (0-9) bằng Regex /\D/g
const numVND = Number(strVND.replace(/\D/g, ''));
console.log('Kết quả VND:', numVND, '| Kiểu dữ liệu:', typeof numVND);

// 3. Lấy số 137 bằng split: 'Showing 1 to 25 of 137 entries' -> 137
// Tách chuỗi thành mảng các từ dựa vào dấu cách ' '
const words = strEntries.split(' ');
// Phần tử chứa số '137' nằm ở vị trí index 5 (hoặc kế cuối)
const numEntries = Number(words[5]);
console.log('Kết quả Entries:', numEntries, '| Kiểu dữ liệu:', typeof numEntries);