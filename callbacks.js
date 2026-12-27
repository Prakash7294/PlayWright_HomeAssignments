let browser = "Chrome";

function checkBrowserVersion(callback) {
    setTimeout(() => {
        callback(browser);
    }, 2000);
}

function printBrowserVersion(browserName) {
    console.log(`Browser version using callback: ${browserName}`);
}

checkBrowserVersion(printBrowserVersion);
