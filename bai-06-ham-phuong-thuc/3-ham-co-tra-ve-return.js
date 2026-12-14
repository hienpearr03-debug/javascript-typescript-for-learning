let soluongTCsuccess = 0;

function getCustomerTotal(){
    // dùng auto playwright để get text từ UI số lượng customer
    const totalCustomer = '4584';
    return totalCustomer;
}


function getCustomerTotal12(){
    // dùng auto playwright để get text từ UI số lượng customer
    const totalCustomer = '4584';
}

console.log('tổng số lượng customer: ' + getCustomerTotal());

console.log('tổng số lượng customer 2: ' + getCustomerTotal12());


//  gán gtri trả về của hàm vào biến CustomerTotal
const totalCustomer = getCustomerTotal(); 
console.log('ss tổng số lượng customer(gán biến): ' + (totalCustomer === '4584' ? 'đúng' : 'sai'));

// hàm CÓ trả về sẽ làm trung gian tính toán cho 1 hàm khác

// hàm KHÔNG trả về sẽ là hàm chạy trực tiếp

function TC1_verifyTheTotalCustomer(){
    const totalCustomer =  getCustomerTotal();

    console.log('ss tổng số lượng customer(hàm verify): ' + (totalCustomer === '4584' ? 'đúng' : 'sai'));
soluongTCsuccess++;
}
TC1_verifyTheTotalCustomer()



function TC2_verifyTheTotalCustomer(){
    const totalCustomer =  getCustomerTotal();

    console.log('ss tổng số lượng customer(hàm verify): ' + (totalCustomer === '4584' ? 'đúng' : 'sai'));
  soluongTCsuccess++;

}
TC2_verifyTheTotalCustomer()
console.log('so luong tong so luong tc: ' + soluongTCsuccess);