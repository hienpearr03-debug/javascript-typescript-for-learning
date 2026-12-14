// Tài khoản test có 3 cấp: adminUser -> profile -> address
const adminUser = {
email: 'admin@example.com',
role: 'admin',
profile: {
displayName: 'Admin Anh Tester',
language: 'en',
address: { city: 'Hà Nội', country: 'Việt Nam' },
},
};

// truy xuất giá trị thuộc tính trong object nhiều cấp
console.log(adminUser.profile.displayName);
console.log(adminUser.profile.address.city);

// cập nhật gtri thuộc tính trong object nhiều cấp
adminUser.profile.language = 'vi';
adminUser.profile.address.city = 'HCM';

console.log(adminUser.profile.address.city)
// console.log(adminUser)

// xóa thuộc tính trong object nhiều cấp
delete adminUser.profile.address;
console.log(adminUser);
