import { Before, After, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, Browser, Page } from '@playwright/test';
import { Actor } from '../screenplay/Actor';
import { BrowseTheWeb } from '../screenplay/Ability';

setDefaultTimeout(60 * 1000);

let browser: Browser;
let page: Page;
export let actor: Actor;

Before(async function () {
    browser = await chromium.launch({ headless: true, channel: 'chrome' }); // Use system Chrome
    const context = await browser.newContext();
    page = await context.newPage();

    actor = Actor.named('User').whoCan(BrowseTheWeb.using(page));
});

After(async function () {
    if (browser) {
        await browser.close();
    }
});
