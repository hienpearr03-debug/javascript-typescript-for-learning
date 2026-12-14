const rawTitle = '\n Forgot Password ';
const expectedTitle = 'Forgot Password';

const actualTile = rawTitle.trim();

if (actualTile === expectedTitle) {
    console.log('PASS');
} else {
    console.log(`fail | Mong đợi: "${expectedTitle}" | Thực tế: "${actualTitle}"`);
}

// toán tử 3 
const soSanh = actualTile === expectedTitle ? 'pass' : 'fail';
console.log('Trạng thái toán tử 3 ngôi:',soSanh);

// 3. Thử bỏ trim() để thấy nhánh FAIL
const untrimmedTitle = rawTitle;

if (untrimmedTitle === expectedTitle) {
  console.log('PASS (không trim)');
} else {
  console.log(
    `FAIL (không trim) | Mong đợi: "${expectedTitle}" | Thực tế: "${JSON.stringify(untrimmedTitle)}"`
  );
}
