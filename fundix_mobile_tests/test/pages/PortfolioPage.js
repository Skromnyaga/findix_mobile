import BasePage from './BasePage.js';

export default class PortfolioPage extends BasePage {
  get portfolioTab() { return '(//android.widget.TextView[@text="Portfolio"])'; }
  get positionAmount() { return '//android.widget.TextView[@resource-id="portfolio_headerCard_title_text"]'; }
  get openPosition() { return '//android.widget.ImageView'; }
  get closeButton() { return '//android.widget.TextView[@text="Close"]';}
  get confirmButton() { return '//android.widget.TextView[@text="Confirm"]';}

  async checkPortfolio(amount) {
    await this.clickElement(this.portfolioTab);
    const element = await this.waitForElement(this.positionAmount);
    const text = await element.getText();
    expect(text).toContain(amount.toString());
  }

  async enterAndClosePosition() {
    await this.clickElement(this.openPosition);
    await this.clickElement(this.closeButton);
    await this.clickElement(this.confirmButton);
  }

  async validateNoOpenPositions() {
    const noPositions = await this.driver.$('//android.widget.TextView[@resource-id="portfolio_emptyList_title_text"]');
    await noPositions.waitForDisplayed({ timeout: 5000 });
  }
}
