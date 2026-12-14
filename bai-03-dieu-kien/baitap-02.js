// 1. Đọc biến môi trường ENV, nếu không truyền thì mặc định là 'dev'
let env = process.env.ENV || 'dev';

env = 'prod';

// 2. Chọn timeout theo môi trường bằng switch...case
let timeout;

switch (env) {
    case 'dev':
        timeout = 60000;
        break;
    case 'staging':
        timeout = 30000;
        break;
    case 'prod':
        timeout = 15000;
        break;
    default:
        console.error(`ENV không hợp lệ: "${env}". Chỉ chấp nhận: dev, staging, prod.`);

}

console.log(timeout);

// 3. Đặt retries mặc định là 2, dùng ?? để giữ nguyên giá trị 0
const configRetries = 0;
const retries = configRetries ?? 2;

// 4. In kết quả theo đúng mẫu
console.log(`[${env}] timeout=${timeout}, retries=${retries}`);