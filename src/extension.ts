import * as vscode from 'vscode';

// 声明一个状态栏项变量和一个定时器变量
let statusBarItem: vscode.StatusBarItem;
let timer: NodeJS.Timeout | undefined;

// 插件激活时调用的函数
export function activate(context: vscode.ExtensionContext) {

    // 注册一个命令，虽然我们主要用自动更新，但手动更新的命令也注册一下
    const manualUpdateCommand = vscode.commands.registerCommand('salary-tracker.updateSalary', () => {
        updateStatusBar();
        vscode.window.showInformationMessage('Salary Tracker Updated!');
    });
    context.subscriptions.push(manualUpdateCommand);

    // 创建状态栏项
    statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Left, 100);
    statusBarItem.tooltip = 'Salary earned so far this month';
    context.subscriptions.push(statusBarItem);

    // 监听配置文件的变动
    // 当用户在设置里修改了月薪或刷新频率时，会触发这个监听
    context.subscriptions.push(vscode.workspace.onDidChangeConfiguration(e => {
        if (e.affectsConfiguration('salary-tracker')) {
            // 如果变动影响了我们的插件配置，则重置定时器
            resetTimer();
        }
    }));

    // 初始化定时器
    resetTimer();

    // 立即更新一次并显示
    updateStatusBar();
    statusBarItem.show();
}

// 重置定时器的函数
function resetTimer() {
    // 如果已有定时器，先清除
    if (timer) {
        clearInterval(timer);
        timer = undefined;
    }

    // 从 VS Code 的设置中读取刷新频率
    const config = vscode.workspace.getConfiguration('salary-tracker');
    const refreshFrequency: string = config.get('refreshFrequency', 'Every Second');

    let interval = 0;
    switch (refreshFrequency) {
        case 'Every Second':
            interval = 1000;
            break;
        case 'Every 10 Seconds':
            interval = 10000;
            break;
        case 'Every Minute':
            interval = 60000;
            break;
        case 'Manually':
            // 如果是手动，则不设置定时器
            return;
    }

    // 根据用户选择的频率设置新的定时器
    timer = setInterval(updateStatusBar, interval);
}

// 更新状态栏显示的核心函数
function updateStatusBar(): void {
    // 从 VS Code 的设置中读取月薪
    const config = vscode.workspace.getConfiguration('salary-tracker');
    const monthlySalary: number = config.get('monthlySalary', 0);

    if (monthlySalary <= 0) {
        statusBarItem.text = `$(pulse) Set Salary`; // 如果没设置薪水，提示用户设置
        statusBarItem.command = 'workbench.action.openSettings'; // 点击可以打开设置
        return;
    }
    statusBarItem.command = 'salary-tracker.updateSalary'; // 恢复点击手动刷新

    // --- 核心计算逻辑 ---
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    
    // 获取本月的天数，创建一个指向下个月第0天的日期对象，它会自动回退到本月的最后一天
    const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    const totalSecondsInMonth = daysInMonth * 24 * 60 * 60;

    const elapsedSeconds = (now.getTime() - startOfMonth.getTime()) / 1000;

    const earnedAmount = (monthlySalary / totalSecondsInMonth) * elapsedSeconds;

    // 更新状态栏文本，格式化为带两位小数的货币形式
    // 在这里加入了 💰 emoji
    statusBarItem.text = `$(credit-card)💰这个月已经赚了: ¥${earnedAmount.toFixed(2)}`;
}

// 插件停用时调用的函数
export function deactivate() {
    // 清理资源，如清除定时器
    if (timer) {
        clearInterval(timer);
    }
}