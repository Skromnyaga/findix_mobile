import BasePage from './BasePage.js';

export default class MarketsPage extends BasePage {
  get marketsTab() { return '//android.widget.TextView[@text="Markets"]'; }
  get usdJpyPair() { return '//android.widget.TextView[@resource-id="markets_currencyPriceCard_name_text" and @text="USDJPY"]'; }
  get oneHTimeframe() { return '//android.widget.TextView[@resource-id="assetDetails_periodFilterList_item_h1"]'; }
  get amountButton5000() { return '//android.widget.TextView[@text="5,000"]'; }
  get sellNowButton() { return '//android.widget.TextView[@text="Sell now"]'; } 
  get sellButton() { return '//android.widget.TextView[@text="Sell"]'; }

  async selectMarketsAndPair(text, locator) {
    await this.clickElement(this.marketsTab);
    await this.scrollToText(text);
    await this.clickElement(locator);
  }

  async selectTimeframe() {
    await this.clickElement(this.oneHTimeframe);
    await this.clickElement(this.sellButton);
  }

  async enterAmountAndSell() {
    await this.clickElement(this.amountButton5000);
    await this.clickElement(this.sellNowButton);
  }
}