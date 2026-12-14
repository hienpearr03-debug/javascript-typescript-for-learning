// Có đặt BASE_URL thì dùng, không thì chạy trên CRM demo
let BASE_URL = undefined;

const baseUrl = process.env.BASE_URL ?? 'https://crm.anhtester.com';
console.log(`Môi trường test: ${baseUrl}`);