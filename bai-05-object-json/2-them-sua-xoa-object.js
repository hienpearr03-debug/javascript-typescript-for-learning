const adminUser = {
  email: 'admin@example.com',
  role: 'admin',
  tempNote: 'ghi chú tạm',
};

adminUser.role = 'project-manager'; // sửa thuộc tính đã có
adminUser.isActive = true;          // thêm thuộc tính mới
delete adminUser.tempNote;          // xoá thuộc tính

// console.log(adminUser);


let testUser = {
    email: 'admin@example.com',
    pw: '123',
    role: 'active',
    status: 'active'
}

testUser.role ='User';
console.log (testUser);


for(let userKey of Object.keys(testUser)) {
    console.log(userKey + ":" + testUser[userKey]);
}