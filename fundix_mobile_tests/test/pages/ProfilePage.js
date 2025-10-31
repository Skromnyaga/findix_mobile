import BasePage from './BasePage.js';

export default class ProfilePage extends BasePage {
  get profileTab() { return '//android.view.ViewGroup[@resource-id="headerAvatar"]/android.view.ViewGroup'; }
  get signOutButton() { return '//android.widget.TextView[@text="Sign Out"]'; }
  get confirmLogoutButton() { return '//android.widget.TextView[@text="Log out"]'; }

  async logout() {
    await this.clickElement(this.profileTab);
    await this.scrollToText('Sign Out');
    await this.clickElement(this.signOutButton);
    await this.clickElement(this.confirmLogoutButton);
  }
}
