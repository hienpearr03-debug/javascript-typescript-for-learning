const menu = ['  Dashboard', 'Customers ', '', ' Projects  ', 'Tasks\n'];

// Bước 1: Làm sạch khoảng trắng thừa bằng map
const trimmedMenu = menu.map((item) => item.trim());

// Bước 2: Bỏ phần tử rỗng bằng filter
const cleanMenu = trimmedMenu.filter((item) => item !== '');

// Bước 3: In từng tên kèm số thứ tự từ 1 bằng vòng lặp for
for (let i = 0; i < cleanMenu.length; i++) {
  console.log(`${i + 1}. ${cleanMenu[i]}`);
}

// Bước 4: Kiểm tra danh sách có 'Projects' không bằng includes
const hasProjects = cleanMenu.includes('Projects');
console.log('Có Projects không:', hasProjects);