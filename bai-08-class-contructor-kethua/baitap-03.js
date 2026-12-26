class BasePage {
    constructor(path) {
        this.url = `https://crm.anhtester.com${path}`;
    }

    open() {
        console.log(`Mở trang ${this.url}`);
    }
}

class LoginPage extends BasePage {
    constructor() {
        super('/admin/authentication');
        this.emailLabel = 'Email Address';
    }

    login(email) {
        console.log(`Điền "${email}" vào ô ${this.emailLabel}`);
        return email.includes('@');
    }
}

// Tách phần kiểm thử / assertion ra khỏi Page Object
const loginPage = new LoginPage();
loginPage.open();

const email = 'admin@example.com';
const isValidEmail = loginPage.login(email);
console.log(isValidEmail ? 'PASS' : 'FAIL');