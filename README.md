# 💰 Salary Tracker (摸鱼薪水计算器)

[![Visual Studio Marketplace Version](https://img.shields.io/visual-studio-marketplace/v/[你的发行者名字].salary-tracker?style=flat-square&logo=visual-studio-code)](https://marketplace.visualstudio.com/items?itemName=[你的发行者名字].salary-tracker)
[![Visual Studio Marketplace Installs](https://img.shields.io/visual-studio-marketplace/i/[你的发行者名字].salary-tracker?style=flat-square)](https://marketplace.visualstudio.com/items?itemName=[你的发行者名字].salary-tracker)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)

A fun VS Code extension that shows you how much you've earned this month, right down to the second. Perfect for staying motivated (or for justifying that next coffee break!).

---

![Salary Tracker Demo](https://raw.githubusercontent.com/[你的 GitHub 用户名]/salary-tracker/main/images/demo.gif)

## ✨ Features

* **Real-time Earning Display**: Shows your accumulated salary from the start of the month to the current moment in your VS Code status bar.
* **Highly Customizable**: Set your own monthly salary and choose how often the display updates.
* **Lightweight & Unobtrusive**: Sits quietly in your status bar, providing a fun, ambient source of motivation.
* **Easy Configuration**: All settings are managed through the standard VS Code settings UI.

## 🚀 How to Use

1.  Install the "Salary Tracker" extension from the VS Code Marketplace.
2.  Open the VS Code Settings UI:
    * Use the shortcut `Ctrl + ,` (or `Cmd + ,` on macOS).
    * Or click on the Gear icon ⚙️ > Settings.
3.  In the search bar, type `Salary Tracker` to find the extension's settings.
4.  Configure the two available options (see below).
5.  That's it! Look at your status bar (usually in the bottom-left corner) to see your earnings grow.

## ⚙️ Extension Settings

This extension contributes the following settings:

* **`salary-tracker.monthlySalary`**:
    * Type: `number`
    * Default: `20000`
    * Description: Your total monthly salary before any deductions. This is the basis for the calculation.

* **`salary-tracker.refreshFrequency`**:
    * Type: `string`
    * Default: `Every Second`
    * Description: How often the earned amount in the status bar should update.
    * Options:
        * `Every Second`
        * `Every 10 Seconds`
        * `Every Minute`
        * `Manually` (Only updates when the configuration is changed or a command is run).

## 📄 Release Notes

### 1.0.0

-   Initial release of Salary Tracker!
-   Real-time salary calculation.
-   Configurable monthly salary and refresh frequency.

---

## 💬 Feedback & Contribution

Found a bug or have a feature request? Please open an issue on our [GitHub repository](https://github.com/[你的 GitHub 用户名]/salary-tracker/issues).

Contributions are always welcome!

## 📜 License

This extension is licensed under the [MIT License](https://github.com/[你的 GitHub 用户名]/salary-tracker/blob/main/LICENSE).

**Happy Coding (and Earning)!**