# NOTE: Login and Password are deleted for security
# Fundix Mobile Test Automation

This project provides automated UI tests for the Fundix mobile application using WebDriverIO, Appium, and Android Emulator. Tests cover the full flow: login, open position, close, and logout.

## Prerequisites

- **Node.js** (v14 or higher): Install from [nodejs.org](https://nodejs.org/).
- **Android Studio**: Install from [developer.android.com/studio](https://developer.android.com/studio). Set up SDK and create an AVD (Android Virtual Device) emulator.
- **Appium**: Install globally via npm: `npm install -g appium` and UiAutomator2 driver: `appium driver install uiautomator2`.
- **Java JDK** (v8 or higher): Ensure it's installed and `JAVA_HOME` is set.
- **ADB**: Comes with Android SDK; add to PATH.

## Setup

1. Clone the repository and install dependencies:
   ```
   npm install
   ```

2. Place the Fundix APK in the `apk/` folder (e.g., `apk/Fundix.apk`).

3. Update `wdio.conf.js` if needed (e.g., device name, APK path).

4. Start Android Emulator:
   ```
   emulator -avd <your_avd_name>
   ```
   Replace `<your_avd_name>` with your AVD name (check in Android Studio).

5. Verify emulator connection:
   ```
   adb devices
   ```

## Running Tests

1. Start Appium server in a separate terminal:
   ```
   npx appium
   ```

2. Run the tests:
   ```
   npx wdio run wdio.conf.js
   ```

   Tests will execute on the emulator, covering login, position opening/closing, and logout.

## Using Appium Inspector

To inspect elements manually:
1. Start Appium server and emulator as above.
2. Open Appium Inspector (from Appium Desktop or CLI).
3. Use these capabilities:
   ```json
   {
     "platformName": "Android",
     "platformVersion": "16",
     "deviceName": "emulator-5554",
     "automationName": "UiAutomator2",
     "appPackage": "com.amega.fundix",
     "noReset": true,
     "newCommandTimeout": 240,
     "appWaitTimeout": 30000
   }
   ```
4. Connect and inspect elements for debugging.

## Additional Commands

- **Kill Appium processes**: `pkill -f appium`
- **Reinstall app on emulator**: `adb install -r apk/Fundix.apk`
- **View logs**: Run tests with `--logLevel info` for more output.
- **Run specific test**: Use `npx wdio run wdio.conf.js --spec test/specs/fundixTest.js`

## Project Structure

- `test/specs/`: Test files (e.g., fundixTest.js).
- `test/pages/`: Page object classes (e.g., LoginPage.js, BasePage.js).
- `wdio.conf.js`: WebDriverIO configuration.
- `apk/`: Folder for APK files.

## Troubleshooting

- **Emulator not starting**: Ensure AVD is created and SDK paths are correct.
- **Appium connection issues**: Check ports (default 4723) and firewall.

