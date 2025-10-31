export const config = {
  runner: 'local',
  specs: ['./test/specs/**/*.js'],
  exclude: [],
  maxInstances: 1,
  capabilities: [{
    platformName: 'Android',
    'appium:platformVersion': '16',
    'appium:deviceName': 'emulator-5554', 
    'appium:automationName': 'UiAutomator2',
    'appium:appPackage': 'com.amega.fundix', 
    // 'appium:app': 'C:\\Users\\QA\\findix_mobile\\fundix_mobile_tests\\apk\\Fundix.apk', 
    // 'appium:appActivity': 'com.amega.fundix.MainActivity',
    'appium:noReset': true,
    'appium:newCommandTimeout': 240,
    'appium:appWaitTimeout': 30000
  }],
  services: ['appium'], 
  logLevel: 'info',
  bail: 0,
  baseUrl: '',
  waitforTimeout: 10000,
  connectionRetryTimeout: 60000, 
  connectionRetryCount: 3,
  hostname: 'localhost',
  port: 4723,
  framework: 'mocha',
  reporters: ['spec'],
  mochaOpts: {
    ui: 'bdd',
    timeout: 70000
  },
  afterTest: async function (test, context, { error, result, duration, passed, retries }) {
    if (!passed) {
      await browser.saveScreenshot(`./screenshots/${test.title}-failed.png`);
    }
  }
};
