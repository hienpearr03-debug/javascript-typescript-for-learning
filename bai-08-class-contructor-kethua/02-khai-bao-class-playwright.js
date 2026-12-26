class PlaywrightHelper {
    constructor(page) {
        this.page = page;
    }
    clickElement(locator){
    //   xử lý click element
    this.page.click(locator);
    }

    fill(locator,text){
        //   xử lý điền text vào element
        this.page.fill(locator, text);
    }