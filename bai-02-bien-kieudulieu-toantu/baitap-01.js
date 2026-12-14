// ghép url đầy đủ từ baseurl
const baseUrl = "https://demo.anhtester.com";
const path = "/admin/authentication/forgot_password";

const fullUrl = baseUrl + path;

console.log(fullUrl);

// bỏ khoảng trắng trong câu  kèm lenghth
let title1 = '\n Forgot Password ';
let title2= '\n Confirm ';

let cleantitle = title1.trim();
let cleantitle1 = title2.trim();

console.log(cleantitle.length);
console.log(cleantitle1.length);

console.log(cleantitle);
console.log(cleantitle1);

// kiểm tra tiêu đề
console.log(cleantitle === 'Forgot Password');

// kiểm tra xem có từ forgot 
let titleTab = 'Perfex CRM | Anh Tester Demo - Login';
console.log(titleTab.includes());