// // The module 'vscode' contains the VS Code extensibility API
// // Import the module and reference it with the alias vscode in your code below
// import * as vscode from 'vscode';

// // This method is called when your extension is activated
// // Your extension is activated the very first time the command is executed
// export function activate(context: vscode.ExtensionContext) {

// 	// Use the console to output diagnostic information (console.log) and errors (console.error)
// 	// This line of code will only be executed once when your extension is activated
// 	console.log('Congratulations, your extension "azkar" is now active!');

// 	// The command has been defined in the package.json file
// 	// Now provide the implementation of the command with registerCommand
// 	// The commandId parameter must match the command field in package.json
// 	const disposable = vscode.commands.registerCommand('azkar.helloWorld', () => {
// 		// The code you place here will be executed every time your command is executed
// 		// Display a message box to the user
// 		vscode.window.showInformationMessage('Hello World from azkar!');
// 	});

// 	context.subscriptions.push(disposable);
// }

// // This method is called when your extension is deactivated
// export function deactivate() {}

import * as vscode from 'vscode';

let interval: NodeJS.Timeout | undefined;

export function activate(context: vscode.ExtensionContext) {

    // 🟢 رسالة عند فتح VS Code
    vscode.window.showInformationMessage("بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ 🌿");

    // 📿 قائمة الأذكار العامة
    const generalAzkar = [
        "سبحان الله",
        "الحمد لله",
        "الله أكبر",
        "لا إله إلا الله",
        "استغفر الله العظيم",
        "اللهم صل وسلم على نبينا محمد",
        "لا حول ولا قوة إلا بالله",
        "سبحان الله وبحمده، سبحان الله العظيم"
    ];

    // 🌅 أذكار الصباح
    const morningAzkar = [
        "اللهم بك أصبحنا وبك أمسينا وبك نحيا وبك نموت وإليك النشور",
        "أصبحنا وأصبح الملك لله",
        "رضيت بالله ربًا وبالإسلام دينًا وبمحمد ﷺ نبيًا",
        "اللهم إني أسألك خير هذا اليوم"
    ];

    // 🌙 أذكار المساء
    const eveningAzkar = [
        "اللهم بك أمسينا وبك أصبحنا وبك نحيا وبك نموت وإليك المصير",
        "أمسينا وأمسى الملك لله",
        "اللهم إني أسألك خير هذه الليلة",
        "أعوذ بكلمات الله التامات من شر ما خلق"
    ];

    function getCurrentPeriodAzkar(): string[] {
        const hour = new Date().getHours();

        if (hour >= 5 && hour < 12) {
            return morningAzkar;
        } else {
            return eveningAzkar;
        }
    }

    function getRandomItem(list: string[]): string {
        return list[Math.floor(Math.random() * list.length)];
    }

    function showRandomReminder() {
        const allAzkar = [
            ...generalAzkar,
            ...getCurrentPeriodAzkar()
        ];

        const message = getRandomItem(allAzkar);

        vscode.window.showInformationMessage(`📿 ${message}`);
    }

    // ⏱️ قراءة الإعدادات
    const config = vscode.workspace.getConfiguration('islamicReminder');
    const intervalTime = config.get<number>('interval') || 60;

    // ⏳ تشغيل التايمر
    interval = setInterval(showRandomReminder, intervalTime * 1000);

    // 🎯 أمر يدوي
    context.subscriptions.push(
        vscode.commands.registerCommand('islamicReminder.showNow', showRandomReminder)
    );

    // 🧹 تنظيف
    context.subscriptions.push({
        dispose: () => {
            if (interval) {
                clearInterval(interval);
            }
        }
    });
}

export function deactivate() {
    if (interval) {
        clearInterval(interval);
    }
}
