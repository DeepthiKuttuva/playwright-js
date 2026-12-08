export class Overview{
    constructor(page){
        this.page=page;
        this.finish=page.locator('#finish');
    }
    async finishApplication(){
        await this.finish.click();
    }
}