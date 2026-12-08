export class Confirmation{
    constructor(page){
        this.page=page;
        this.backButton=page.locator('#back-to-products');
        this.checkoutComplete=page.locator('#checkout_complete_container');
    }
    async orderConfirmation() {
       await this.checkoutComplete.waitFor();
       await this.backButton.click();
    }
}