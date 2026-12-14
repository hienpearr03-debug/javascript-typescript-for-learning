// Điểm danh lớp có 5 bạn: cùng một việc, làm 5 lần
// i++ nghĩa là tăng i lên 1 đơn vị sau mỗi lần lặp
// i+=2 nghĩa là tăng lên 2 đơn vị

for (let i = 1; i <= 11; i+=2) {
  console.log(`Điểm danh bạn số ${i}`);
}
console.log('Điểm danh xong');

for(let i=0; i <=20; i++) {
    // kiểm tra số chẵn
    if(i %2 ===0) {
        console.log(`số chẵn: ` +i );
    }
}