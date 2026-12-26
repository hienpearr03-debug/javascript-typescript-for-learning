class LoginPage {
    #headerPage = 'login';

    getHeaderPage() {
        return this.#headerPage;
    }
}

const loginPage = new LoginPage();
console.log(loginPage.getHeaderPage()); // 'login'

class CustomerPage{
    #headerPage = 'customer management';

    getHeaderPage() {
        return this.#headerPage;
    }
}

const customerPage = new CustomerPage();
console.log(customerPage.getHeaderPage()); // 'customer'