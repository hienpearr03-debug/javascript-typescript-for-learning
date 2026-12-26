// Phải dùng từ khóa 'import' để gọi đường dẫn file khác vào
import { BasePage } from './BasePage.js';

export class LoginPage{
  constructor(page) {
    this.emailLabel = 'Email Address';
    this.passwordLabel = 'Password';
    this.loginButtonName = 'Login';
  }

  login(email, password) {
    const basePage = new BasePage('page','http://crm.anhtester.com/admin/authentication');
    basePage.open();


    this.page.fill(this.emailLabel, email);
    this.page.fill(this.passwordLabel, password);
    this.page.click(this.loginButtonName);
  }
}