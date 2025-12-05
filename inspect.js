const { chromium } = require('playwright');

(async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage();
    await page.goto('https://demo.testim.io/');

    // Wait for the app to load
    await page.waitForLoadState('networkidle');

    console.log('Page Title:', await page.title());

    // Dump inputs
    const inputs = await page.evaluate(() => {
        return Array.from(document.querySelectorAll('input')).map(el => ({
            type: el.type,
            name: el.name,
            placeholder: el.placeholder,
            label: el.labels && el.labels[0] ? el.labels[0].innerText : 'no-label',
            class: el.className
        }));
    });
    console.log('Inputs:', JSON.stringify(inputs, null, 2));

    // Dump buttons
    const buttons = await page.evaluate(() => {
        return Array.from(document.querySelectorAll('button')).map(el => ({
            text: el.innerText,
            class: el.className
        }));
    });
    console.log('Buttons:', JSON.stringify(buttons, null, 2));

    await browser.close();
})();
