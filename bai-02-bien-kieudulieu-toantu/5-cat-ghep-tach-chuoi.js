let firstName = 'Hien';
let lastName = 'Le';
let fullName = firstName + lastName;
console.log(fullName);

// tách chuỗi dùng split() và lấy phần tử trong mảng kết quả
const pageTitle = 'Perfex CRM | Anh Tester Demo - Login';

console.log(pageTitle.split(' - '));
console.log(pageTitle[1]);

let str3 = 'showing 1 to 25 of 4,254 entries';
let soItem = str3.split(' ')[5]; // tách chuỗi str3 thành mảng và lấy phần tử thứ 4
