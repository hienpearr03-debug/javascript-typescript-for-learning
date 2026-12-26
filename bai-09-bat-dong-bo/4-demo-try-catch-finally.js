async function fetchData() {
    try {
        // Địa chỉ không tồn tại nên dòng này ném lỗi
        const response = await fetch('https://crm-khong-ton-tai.invalid');
        console.log('Status:', response.status);
    } catch (error) {
        console.log('Có lỗi xảy ra:', error.message);
    }
}

fetchData();

console.log('==============================');

try {
    console.log('đang thực hiện xử lý');
    let number = 10;
    if (number > 5) {
        throw new Error('Số lớn hơn 5, ném lỗi');
    }
} catch (error) {
    console.log('Có lỗi xảy ra:', error.message);
} finally {
    console.log('Finally: luôn được thực thi!');
}