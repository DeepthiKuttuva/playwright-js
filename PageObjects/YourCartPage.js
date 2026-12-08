export class YourCartPage{
    constructor(page){
        this.page =page;
        this.checkoutButton = page.locator('#checkout');
    }
    async checkoutApplication() {
        await this.checkoutButton.click();
    }
}