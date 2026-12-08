export class LoginPage {
    constructor(page){ //constructor is starting point and storing it in page
        this.page=page;
        this.usernameTextField = page.locator('#user-name');
        this.passwordTextField = page.locator('#password');
        this.loginButton       = page.locator('#login-button');
    }
    async openApplication(){
        await this.page.goto('https://www.saucedemo.com');
    }
    async loginToApplication(username,password){
        await this.usernameTextField.fill(username);
        await this.passwordTextField.fill(password);
        await this.loginButton.click();
        console.log('login success')
    }
    async closeApplication(){
        await this.page.close();
    }
}
