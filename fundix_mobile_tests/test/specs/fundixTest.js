import LoginPage from '../pages/LoginPage.js';
import MarketsPage from '../pages/MarketsPage.js';
import PortfolioPage from '../pages/PortfolioPage.js';
import ProfilePage from '../pages/ProfilePage.js';

describe('Fundix Mobile Test', () => {
  let loginPage, marketsPage, portfolioPage, profilePage;

  before(async () => {
    loginPage = new LoginPage(driver);
    marketsPage = new MarketsPage(driver);
    portfolioPage = new PortfolioPage(driver);
    profilePage = new ProfilePage(driver);
  });

  it('should complete the full flow: login, open position, close, logout', async () => {
    await loginPage.login('your_login', 'your_password');
    await marketsPage.selectMarketsAndPair('USDJPY', marketsPage.usdJpyPair);
    await marketsPage.selectTimeframe();
    await marketsPage.enterAmountAndSell();
    await portfolioPage.checkPortfolio('$5,000');
    await portfolioPage.enterAndClosePosition();
    await portfolioPage.validateNoOpenPositions();
    await profilePage.logout();
  });
});