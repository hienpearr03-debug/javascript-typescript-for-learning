// // Bản thiết kế: viết MỘT lần
// class Nha {
//   constructor(chuNha, soPhong) {
//     this.chuNha = chuNha;
//     this.soPhong = soPhong;
//   }

//   moTa() {
//     console.log(`Nhà của ${this.chuNha} có ${this.soPhong} phòng`);
//   }
// }

// // Căn nhà thật: xây NHIỀU lần từ cùng một bản thiết kế
// const nhaAn = new Nha('An', 3);
// const nhaBinh = new Nha('Bình', 5);

// nhaAn.moTa();
// nhaBinh.moTa();
// console.log(nhaAn);


class Hocsinh {
     diaChi = 'Hà Nội'; 

    constructor(ten, tuoi) {

        this.ten = ten;
        this.tuoi = tuoi;
    }
    getInfo() {
        console.log('Họ tên ' + this.ten);
        console.log('Tuổi ' + this.tuoi);
        console.log('Địa chỉ ' + this.diaChi);
     
    }
}


const hocSinh1 = new Hocsinh('Nguyễn Văn A', 18); 
const hocSinh2 = new Hocsinh('Nguyễn Văn B', 19);

hocSinh1.getInfo();
hocSinh2.getInfo();



class NhanVien{
    hoTen = 'Nguyễn Văn A';
    tuoi = 30;

    getInfo(){
        console.log('Họ tên ' + this.hoTen);
        console.log('Tuổi ' + this.tuoi);
    }
}
const nhanVien1 = new NhanVien();
nhanVien1.getInfo();