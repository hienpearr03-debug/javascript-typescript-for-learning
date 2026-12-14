// Dữ liệu giả lập theo dạng một API danh sách khách hàng hay trả về
const response = {
  status: 200,
  data: {
    total: 2,
    customers: [
      {
        id: 1,
        company: 'Anh Tester Co',
        isActive: true,
        contacts: [
          { name: 'An', email: 'an@example.com', isPrimary: true },
          { name: 'Bình', email: 'binh@example.com', isPrimary: false },
        ],
      },
      {
        id: 2,
        company: 'Beta Ltd',
        isActive: false,
        contacts: [],
      },
    ],
  },
};

// 1. In cả cục: phần lồng sâu bị ghi gọn thành [Object]
console.log(response);

for(const customer of response.data.customers){
    console.log(`${customer.company}: ${customer.contacts.length} liên hệ`);
    for (const contact of customer.contacts){
        console.log(`   -${contact.name} (${contact.email})`);
    }
}


