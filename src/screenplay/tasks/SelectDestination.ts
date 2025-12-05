import { Task } from '../Task';
import { Actor } from '../Actor';
import { BrowseTheWeb } from '../abilities/BrowseTheWeb';

export class SelectDestination extends Task {
    constructor(private destinationName: string) {
        super();
    }

    static named(destinationName: string): SelectDestination {
        return new SelectDestination(destinationName);
    }

    async performAs(actor: Actor): Promise<void> {
        const page = actor.abilityTo(BrowseTheWeb).getPage();

        // Wait for destination cards/items to load
        // Selector: container for destination items
        // Adjust based on actual DOM structure (could be cards, list items, etc.)
        await page.waitForSelector('.destination-card, .trip-item, [data-testid*="destination"]', {
            timeout: 10000
        }).catch(() => {
            console.log('Destination items selector may need adjustment');
        });

        // Find and click the destination that matches the name
        // Selector: clickable element (button, link, card) containing the destination name
        // This looks for a button or link with the destination name
        const destinationElement = page.locator(`button:has-text("${this.destinationName}"), a:has-text("${this.destinationName}")`).first();

        // Alternative: if destinations are in cards with a "Select" or "Book" button
        // const destinationCard = page.locator(`.destination-card:has-text("${this.destinationName}")`);
        // const selectButton = destinationCard.locator('button:has-text("Select"), button:has-text("Book")');

        await destinationElement.click();
    }
}
