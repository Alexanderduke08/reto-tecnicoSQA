import { Task } from '../Task';
import { Actor } from '../Actor';
import { BrowseTheWeb } from '../abilities/BrowseTheWeb';

export class OpenHomePage extends Task {
    static at(url: string = 'https://demo.testim.io/'): OpenHomePage {
        return new OpenHomePage();
    }

    async performAs(actor: Actor): Promise<void> {
        const page = actor.abilityTo(BrowseTheWeb).getPage();

        // Navigate to the Space & Beyond demo page
        await page.goto('https://demo.testim.io/');

        // Wait for the page to fully load
        await page.waitForLoadState('networkidle');
    }
}
