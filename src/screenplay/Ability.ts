import { Page } from '@playwright/test';

export abstract class Ability {
}

export class BrowseTheWeb extends Ability {
    constructor(private page: Page) {
        super();
    }

    static using(page: Page): BrowseTheWeb {
        return new BrowseTheWeb(page);
    }

    getPage(): Page {
        return this.page;
    }
}
