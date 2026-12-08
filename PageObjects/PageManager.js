//Keeping all the imports and const in PageManager and from here we will call them in test instead of mentioning in the import and const in test file
import  {LoginPage} from './LoginPage'
import  {HomePage}  from './HomePage'
import  {YourCartPage} from './YourCartPage'
import  {YourInfo} from './YourInfo'
import  {Overview} from './Overview'
import {Confirmation} from './Confirmation'
export class PageManager{
    constructor(page){
        this.page=page;
        this.loginPageinstance=new LoginPage(page);
        this.homepageinstance = new HomePage(page);
        this.yourCartinstance = new YourCartPage(page);
        this.yourInfoinstance = new YourInfo(page);
        this.overviewInstance = new Overview(page);
        this.confirmationInstance = new Confirmation(page);
    }
    getLoginPageInstance(){
        return this.loginPageinstance;
    }
    getHomePageInstance(){
        return this.homepageinstance;
    }
    getYourCartInstance(){
        return this.yourCartinstance;
    }
    getYourInfoinstance(){
        return this.yourInfoinstance;
    }
    getOverviewInstance(){
        return this.overviewInstance;
    }
    getConfirmationInstance(){
        return this.confirmationInstance;
    }
}