import BasePage from './BasePage.js';

export default class LoginPage extends BasePage {
  get emailField() { return '//android.widget.EditText[@resource-id="login_email_input"]'; }
  get passwordField() { return '//android.widget.EditText[@resource-id="login_password_input"]'; }
  get continueButton() { return '//android.widget.TextView[@text="Continue"]'; }
  get signInButton() { return '//android.widget.TextView[@text="Sign in"]'; }

  async login(email, password) {
    const signInBtn = await $(this.signInButton);  
    
    if (await signInBtn.isDisplayed()) {  
      await signInBtn.click(); 
    } 
      await this.setText(this.emailField, email);
      await this.setText(this.passwordField, password);
      await this.clickElement(this.continueButton);
  }
}